import { useState } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Avatar } from 'primereact/avatar';
import { Badge } from 'primereact/badge';
import { Tag } from 'primereact/tag';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { ConfirmDialog } from 'primereact/confirmdialog';
import { DataView } from 'primereact/dataview';
import { Checkbox } from 'primereact/checkbox';
import { RadioButton } from 'primereact/radiobutton';
import { Switch } from 'primereact/switch';
import { ToggleButton } from 'primereact/togglebutton';
import { Tabs } from 'primereact/tabs';
import { Divider } from 'primereact/divider';
import { Popover } from 'primereact/popover';
import { IconField } from 'primereact/iconfield';
import type { InputNumberValueChangeEvent } from '@primereact/types/shared/inputnumber';
import type { SwitchChangeEvent } from '@primereact/types/shared/switch';
import type { RadioButtonGroupValueChangeEvent } from '@primereact/types/shared/radiobutton';
import type { DialogChangeEvent, DialogContentInstance } from '@primereact/types/shared/dialog';
import type { PopoverContentInstance } from '@primereact/types/shared/popover';
import type { ToggleButtonIndicatorInstance } from '@primereact/types/shared/togglebutton';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  avatar: string;
  joinDate: string;
  tasks: number;
  quota: number;
  accessEnabled: boolean;
  department: string;
  lastLogin: string;
}

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: 'Amy Elsner',
      email: 'amy@example.com',
      role: 'admin',
      status: 'active',
      avatar: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
      joinDate: '2023-01-15',
      tasks: 24,
      quota: 100,
      accessEnabled: true,
      department: 'Management',
      lastLogin: '2024-01-15 10:30 AM'
    },
    {
      id: 2,
      name: 'Anna Fali',
      email: 'anna@example.com',
      role: 'developer',
      status: 'active',
      avatar: 'https://primefaces.org/cdn/primevue/images/avatar/annafali.png',
      joinDate: '2023-02-20',
      tasks: 18,
      quota: 50,
      accessEnabled: true,
      department: 'Engineering',
      lastLogin: '2024-01-14 03:45 PM'
    },
    {
      id: 3,
      name: 'Asiya Javayant',
      email: 'asiya@example.com',
      role: 'designer',
      status: 'active',
      avatar: 'https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png',
      joinDate: '2023-03-10',
      tasks: 15,
      quota: 50,
      accessEnabled: true,
      department: 'Design',
      lastLogin: '2024-01-13 11:20 AM'
    },
    {
      id: 4,
      name: 'Onyama Limba',
      email: 'onyama@example.com',
      role: 'viewer',
      status: 'pending',
      avatar: 'https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png',
      joinDate: '2023-12-05',
      tasks: 8,
      quota: 20,
      accessEnabled: false,
      department: 'QA',
      lastLogin: 'Never'
    },
    {
      id: 5,
      name: 'Xuxue Feng',
      email: 'xuxue@example.com',
      role: 'developer',
      status: 'inactive',
      avatar: 'https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png',
      joinDate: '2023-04-22',
      tasks: 12,
      quota: 50,
      accessEnabled: false,
      department: 'Engineering',
      lastLogin: '2023-12-20 09:15 AM'
    },
    {
      id: 6,
      name: 'Ivan Magalhaes',
      email: 'ivan@example.com',
      role: 'developer',
      status: 'active',
      avatar: 'https://primefaces.org/cdn/primevue/images/avatar/ivanmagalhaes.png',
      joinDate: '2023-05-18',
      tasks: 21,
      quota: 50,
      accessEnabled: true,
      department: 'DevOps',
      lastLogin: '2024-01-14 08:00 AM'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editedUser, setEditedUser] = useState<User | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState('tab1');
  const [openPopoverId, setOpenPopoverId] = useState<number | null>(null);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'viewer',
    quota: 20,
    accessEnabled: true
  });

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusSeverity = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'pending': return 'warn';
      case 'inactive': return 'danger';
      default: return 'info';
    }
  };

  const getRoleBadgeSeverity = (role: string) => {
    switch (role) {
      case 'admin': return 'danger';
      case 'developer': return 'info';
      case 'designer': return 'warn';
      default: return 'secondary';
    }
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setEditedUser({ ...user });
    setShowDialog(true);
  };

  const handleDeleteUser = (user: User) => {
    setUserToDelete(user);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      setUsers(users.filter(u => u.id !== userToDelete.id));
      setUserToDelete(null);
    }
  };

  const handleSaveUser = () => {
    if (editedUser) {
      setUsers(users.map(u => u.id === editedUser.id ? editedUser : u));
      setSelectedUser(editedUser);
    }
  };

  const toggleUserSelection = (userId: number) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const toggleAllUsers = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(u => u.id));
    }
  };

  const handleAddUser = () => {
    const user: User = {
      id: Math.max(...users.map(u => u.id)) + 1,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      status: 'pending',
      avatar: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
      joinDate: new Date().toISOString().split('T')[0],
      tasks: 0,
      quota: newUser.quota,
      accessEnabled: newUser.accessEnabled,
      department: 'Unassigned',
      lastLogin: 'Never'
    };

    setUsers([...users, user]);
    setShowAddDialog(false);
    setNewUser({ name: '', email: '', role: 'viewer', quota: 20, accessEnabled: true });
  };

  const updateUserStatus = (userId: number, newStatus: boolean) => {
    setUsers(users.map(u =>
      u.id === userId
        ? { ...u, status: newStatus ? 'active' : 'inactive' }
        : u
    ));
  };

  const updateUserAccess = (userId: number, accessEnabled: boolean) => {
    setUsers(users.map(u =>
      u.id === userId
        ? { ...u, accessEnabled }
        : u
    ));
  };


  const updateUserQuota = (userId: number, newQuota: number | null) => {
    if (newQuota !== null) {
      setUsers(users.map(u =>
        u.id === userId ? { ...u, quota: newQuota } : u
      ));
    }
  };

  const itemTemplate = (user: User) => {
    return (
      <Card className="hover:shadow-lg transition-shadow">
        <Card.Body>
          <Card.Content>
            <div className="flex items-start gap-4">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={selectedUsers.includes(user.id)}
                  onCheckedChange={() => toggleUserSelection(user.id)}
                />
                <Avatar size="xlarge" shape="circle">
                  <Avatar.Image src={user.avatar} />
                  <Avatar.Fallback>{user.name.split(' ').map(n => n[0]).join('')}</Avatar.Fallback>
                </Avatar>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-surface-900 dark:text-white truncate mb-1">{user.name}</h3>
                    <p className="text-sm text-surface-600 dark:text-surface-400 truncate mb-2">{user.email}</p>
                    <div className="flex items-center gap-2">
                      <Badge severity={getRoleBadgeSeverity(user.role)}>{user.role}</Badge>
                      <Tag severity={getStatusSeverity(user.status)}>
                        {user.status}
                      </Tag>
                    </div>
                  </div>
                  <div>
                    <Popover
                      open={openPopoverId === user.id}
                      onOpenChange={(e: any) => setOpenPopoverId(e.value ? user.id : null)}
                    >
                      <Popover.Trigger iconOnly severity="secondary" variant="text" size="small">
                        <i className="pi pi-ellipsis-v" />
                      </Popover.Trigger>
                      <Popover.Portal>
                        <Popover.Content>
                          {(instance: PopoverContentInstance) => {
                            const { popover } = instance;

                            return (
                            <div className="flex flex-col gap-1 py-2 w-48">
                              <Button
                                severity="secondary"
                                variant="text"
                                onClick={() => {
                                  handleViewUser(user);
                                  setOpenPopoverId(null);
                                }}
                              >
                                <i className="pi pi-pencil" />
                                <span className="flex-1 text-left">View/Edit Details</span>
                              </Button>
                              <Button
                                severity="danger"
                                variant="text"
                                onClick={() => {
                                  setOpenPopoverId(null);
                                  requestAnimationFrame(() => handleDeleteUser(user));
                                }}
                              >
                                <i className="pi pi-trash" />
                                <span className="flex-1 text-left">Delete</span>
                              </Button>
                            </div>
                            );
                          }}
                        </Popover.Content>
                      </Popover.Portal>
                    </Popover>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <i className="pi pi-briefcase text-surface-500" />
                    <span className="text-surface-700 dark:text-surface-300">{user.department}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <i className="pi pi-calendar text-surface-500" />
                    <span className="text-surface-700 dark:text-surface-300">Joined {user.joinDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <i className="pi pi-check-circle text-surface-500" />
                    <span className="text-surface-700 dark:text-surface-300">{user.tasks} tasks completed</span>
                  </div>
                </div>

                <Divider />

                <div className="flex items-center justify-between gap-4 mt-3">
                  <ToggleButton
                    pressed={user.status === 'active'}
                    onPressedChange={(e) => updateUserStatus(user.id, e.pressed)}
                    size="small"
                  >
                    <ToggleButton.Indicator>
                      {({ togglebutton }: ToggleButtonIndicatorInstance) =>
                        togglebutton?.state.pressed ? 'Active' : 'Inactive'
                      }
                    </ToggleButton.Indicator>
                  </ToggleButton>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-surface-700 dark:text-surface-300">Access</span>
                    <Switch
                      checked={user.accessEnabled}
                      onCheckedChange={(e: SwitchChangeEvent) => updateUserAccess(user.id, e.checked)}
                    >
                      <Switch.Control>
                        <Switch.Thumb />
                      </Switch.Control>
                    </Switch>
                  </div>
                </div>
              </div>
            </div>
          </Card.Content>
        </Card.Body>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-surface-900 dark:text-white">User Management</h1>
          <p className="text-surface-600 dark:text-surface-400 mt-1">Manage team members and their roles</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)}>
          <i className="pi pi-plus" />
          Add User
        </Button>
      </div>

      <Card>
        <Card.Body>
          <Card.Content>
            <div className="space-y-4 mb-6">
              <IconField>
                <IconField.Icon>
                  <i className="pi pi-search" />
                </IconField.Icon>
                <InputText
                  value={searchTerm}
                  onChange={(e: any) => setSearchTerm(e.target.value)}
                  placeholder="Search users by name, email, or role..."
                  className="w-full"
                />
              </IconField>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Checkbox
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    indeterminate={selectedUsers.length > 0 && selectedUsers.length < filteredUsers.length}
                    onCheckedChange={toggleAllUsers}
                  />
                  <span className="text-sm text-surface-600 dark:text-surface-400">
                    {selectedUsers.length > 0 ? `${selectedUsers.length} selected` : 'Select all'}
                  </span>
                </div>
                {selectedUsers.length > 0 && (
                  <Button severity="danger" variant="outlined" size="small">
                    <i className="pi pi-trash" />
                    Delete Selected
                  </Button>
                )}
              </div>
            </div>

            <DataView value={filteredUsers}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredUsers.map((user) => (
                  <div key={user.id}>
                    {itemTemplate(user)}
                  </div>
                ))}
              </div>
            </DataView>

            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <i className="pi pi-users text-6xl text-surface-300 dark:text-surface-600 mb-4" />
                <p className="text-surface-600 dark:text-surface-400">No users found matching your search</p>
              </div>
            )}
          </Card.Content>
        </Card.Body>
      </Card>

      <Dialog
        open={showDialog}
        onOpenChange={(e: DialogChangeEvent) => setShowDialog(e.value as boolean)}
        dismissableMask
        modal
      >
        <Dialog.Portal style={{ width: '600px' }}>
          <Dialog.Header>
            <Dialog.Title>View/Edit User Details</Dialog.Title>
            <Dialog.HeaderActions>
              <Dialog.Close />
            </Dialog.HeaderActions>
          </Dialog.Header>
          <Dialog.Content>
            {(instance: DialogContentInstance) => {
              const { dialog } = instance;

              return selectedUser && editedUser ? (
              <div className="space-y-4">
              <div className="flex items-center gap-4 pb-4">
                <Avatar size="xlarge" shape="circle">
                  <Avatar.Image src={selectedUser.avatar} />
                  <Avatar.Fallback>{selectedUser.name.split(' ').map(n => n[0]).join('')}</Avatar.Fallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-surface-900 dark:text-white">{selectedUser.name}</h3>
                  <p className="text-surface-600 dark:text-surface-400">{selectedUser.email}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge severity={getRoleBadgeSeverity(selectedUser.role)}>{selectedUser.role}</Badge>
                    <Tag severity={getStatusSeverity(selectedUser.status)}>{selectedUser.status}</Tag>
                  </div>
                </div>
              </div>

              <Divider />

              <Tabs value={activeTab} onValueChange={(e: any) => setActiveTab(e.value)}>
                <Tabs.List>
                  <Tabs.Tab value="tab1">User Info</Tabs.Tab>
                  <Tabs.Tab value="tab2">Roles</Tabs.Tab>
                  <Tabs.Tab value="tab3">Activity</Tabs.Tab>
                  <Tabs.Indicator />
                </Tabs.List>
                <Tabs.Panels>
                  <Tabs.Panel value="tab1">
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-2">
                            Full Name
                          </label>
                          <InputText
                            value={editedUser.name}
                            onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                            className="w-full"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-2">
                            Email
                          </label>
                          <InputText
                            value={editedUser.email}
                            onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                            className="w-full"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-2">
                            Department
                          </label>
                          <InputText
                            value={editedUser.department}
                            onChange={(e) => setEditedUser({ ...editedUser, department: e.target.value })}
                            className="w-full"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-2">
                            Task Quota
                          </label>
                          <InputNumber
                            value={selectedUser.quota}
                            onValueChange={(e: InputNumberValueChangeEvent) => updateUserQuota(selectedUser.id, e.value)}
                            className="w-full"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800 rounded-lg">
                        <div>
                          <p className="font-semibold text-surface-900 dark:text-white">Account Access</p>
                          <p className="text-sm text-surface-600 dark:text-surface-400">Enable or disable user access</p>
                        </div>
                        <Switch
                          checked={editedUser.accessEnabled}
                          onCheckedChange={(e: SwitchChangeEvent) => setEditedUser({ ...editedUser, accessEnabled: e.value })}
                        />
                      </div>
                    </div>
                  </Tabs.Panel>

                  <Tabs.Panel value="tab2">
                    <div className="space-y-4 py-4">
                      <p className="text-sm font-semibold text-surface-700 dark:text-surface-300">Select User Role</p>
                      <RadioButton.Group
                        value={editedUser.role}
                        onValueChange={(e: RadioButtonGroupValueChangeEvent) => {
                          setEditedUser({ ...editedUser, role: e.value as string });
                        }}
                        className="flex flex-col gap-3"
                      >
                        <div className="flex items-center gap-3 p-3 border border-surface-200 dark:border-surface-700 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                          <RadioButton inputId="admin" name="role" value="admin" />
                          <label htmlFor="admin" className="flex-1 cursor-pointer">
                            <p className="font-semibold text-surface-900 dark:text-white">Administrator</p>
                            <p className="text-sm text-surface-600 dark:text-surface-400">Full access to all features</p>
                          </label>
                        </div>
                        <div className="flex items-center gap-3 p-3 border border-surface-200 dark:border-surface-700 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                          <RadioButton inputId="developer" name="role" value="developer" />
                          <label htmlFor="developer" className="flex-1 cursor-pointer">
                            <p className="font-semibold text-surface-900 dark:text-white">Developer</p>
                            <p className="text-sm text-surface-600 dark:text-surface-400">Can create and edit content</p>
                          </label>
                        </div>
                        <div className="flex items-center gap-3 p-3 border border-surface-200 dark:border-surface-700 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                          <RadioButton inputId="designer" name="role" value="designer" />
                          <label htmlFor="designer" className="flex-1 cursor-pointer">
                            <p className="font-semibold text-surface-900 dark:text-white">Designer</p>
                            <p className="text-sm text-surface-600 dark:text-surface-400">Can edit design assets</p>
                          </label>
                        </div>
                        <div className="flex items-center gap-3 p-3 border border-surface-200 dark:border-surface-700 rounded-lg hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                          <RadioButton inputId="viewer" name="role" value="viewer" />
                          <label htmlFor="viewer" className="flex-1 cursor-pointer">
                            <p className="font-semibold text-surface-900 dark:text-white">Viewer</p>
                            <p className="text-sm text-surface-600 dark:text-surface-400">Read-only access</p>
                          </label>
                        </div>
                      </RadioButton.Group>
                    </div>
                  </Tabs.Panel>

                  <Tabs.Panel value="tab3">
                    <div className="space-y-4 py-4">
                      <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800 rounded-lg">
                        <div>
                          <p className="text-sm text-surface-600 dark:text-surface-400">Join Date</p>
                          <p className="font-semibold text-surface-900 dark:text-white">{selectedUser.joinDate}</p>
                        </div>
                        <i className="pi pi-calendar text-2xl text-surface-400" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800 rounded-lg">
                        <div>
                          <p className="text-sm text-surface-600 dark:text-surface-400">Last Login</p>
                          <p className="font-semibold text-surface-900 dark:text-white">{selectedUser.lastLogin}</p>
                        </div>
                        <i className="pi pi-sign-in text-2xl text-surface-400" />
                      </div>

                      <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800 rounded-lg">
                        <div>
                          <p className="text-sm text-surface-600 dark:text-surface-400">Tasks Completed</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge severity="success">{selectedUser.tasks}</Badge>
                            <span className="text-sm text-surface-600 dark:text-surface-400">tasks</span>
                          </div>
                        </div>
                        <i className="pi pi-check-circle text-2xl text-success-500" />
                      </div>
                    </div>
                  </Tabs.Panel>
                </Tabs.Panels>
              </Tabs>

              <Divider />

              <div className="flex gap-2">
                <Button severity="secondary" onClick={dialog?.close} className="flex-1">
                  Close
                </Button>
                <Button onClick={() => { handleSaveUser(); dialog?.close(); }} className="flex-1">
                  <i className="pi pi-save" />
                  Save Changes
                </Button>
              </div>
                </div>
              ) : null;
            }}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>

      <Dialog
        open={showAddDialog}
        onOpenChange={(e: DialogChangeEvent) => setShowAddDialog(e.value as boolean)}
        dismissableMask
        modal
      >
        <Dialog.Portal style={{ width: '500px' }}>
          <Dialog.Header>
            <Dialog.Title>Add New User</Dialog.Title>
            <Dialog.HeaderActions>
              <Dialog.Close />
            </Dialog.HeaderActions>
          </Dialog.Header>
          <Dialog.Content>
            {(instance: DialogContentInstance) => {
              const { dialog } = instance;

              return (
                <div className="space-y-4">

            <div>
              <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-2">
                Full Name
              </label>
              <InputText
                value={newUser.name}
                onChange={(e: any) => setNewUser({ ...newUser, name: e.target.value })}
                className="w-full"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-2">
                Email Address
              </label>
              <InputText
                value={newUser.email}
                onChange={(e: any) => setNewUser({ ...newUser, email: e.target.value })}
                className="w-full"
                placeholder="Enter email address"
              />
            </div>

            <Divider />

            <div>
              <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-3">
                User Role
              </label>
              <RadioButton.Group
                value={newUser.role}
                onValueChange={(e: RadioButtonGroupValueChangeEvent) => setNewUser({ ...newUser, role: e.value as string })}
                className="grid grid-cols-2 gap-2"
              >
                <div className="flex items-center gap-2">
                  <RadioButton inputId="new-admin" name="newRole" value="admin" />
                  <label htmlFor="new-admin" className="cursor-pointer">Admin</label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioButton inputId="new-developer" name="newRole" value="developer" />
                  <label htmlFor="new-developer" className="cursor-pointer">Developer</label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioButton inputId="new-designer" name="newRole" value="designer" />
                  <label htmlFor="new-designer" className="cursor-pointer">Designer</label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioButton inputId="new-viewer" name="newRole" value="viewer" />
                  <label htmlFor="new-viewer" className="cursor-pointer">Viewer</label>
                </div>
              </RadioButton.Group>
            </div>

            <div>
              <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-2">
                Task Quota
              </label>
              <InputNumber
                value={newUser.quota}
                onValueChange={(e: InputNumberValueChangeEvent) => setNewUser({ ...newUser, quota: e.value || 20 })}
                className="w-full"
                min={0}
                max={200}
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800 rounded-lg">
              <div>
                <p className="font-semibold text-surface-900 dark:text-white">Enable Account Access</p>
                <p className="text-sm text-surface-600 dark:text-surface-400">Allow user to login immediately</p>
              </div>
              <Switch
                checked={newUser.accessEnabled}
                onCheckedChange={(e: SwitchChangeEvent) => setNewUser({ ...newUser, accessEnabled: e.value })}
              />
            </div>

            <Divider />

            <div className="flex gap-2">
              <Button
                severity="secondary"
                onClick={dialog?.close}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  handleAddUser();
                  dialog?.close();
                }}
                className="flex-1"
                disabled={!newUser.name || !newUser.email}
              >
                <i className="pi pi-plus" />
                Add User
              </Button>
                </div>
                </div>
              );
            }}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>

      {userToDelete && (
        <ConfirmDialog open={true} onOpenChange={(e: any) => !e.value && setUserToDelete(null)}>
          <ConfirmDialog.Portal>
            <ConfirmDialog.Header>
              <ConfirmDialog.Title>Confirm Deletion</ConfirmDialog.Title>
              <ConfirmDialog.Close />
            </ConfirmDialog.Header>
            <ConfirmDialog.Content>
              <ConfirmDialog.Icon className="pi pi-exclamation-triangle" />
              <ConfirmDialog.Message>
                Are you sure you want to delete {userToDelete.name}? This action cannot be undone.
              </ConfirmDialog.Message>
            </ConfirmDialog.Content>
            <ConfirmDialog.Footer>
              <ConfirmDialog.Cancel variant="outlined">Cancel</ConfirmDialog.Cancel>
              <ConfirmDialog.Action severity="danger" onClick={confirmDelete}>Delete</ConfirmDialog.Action>
            </ConfirmDialog.Footer>
          </ConfirmDialog.Portal>
        </ConfirmDialog>
      )}
    </div>
  );
}
