import { Card } from 'primereact/card';
import { Panel } from 'primereact/panel';
import { Accordion } from 'primereact/accordion';
import { Avatar } from 'primereact/avatar';
import { Badge } from 'primereact/badge';
import { Button } from 'primereact/button';
import { ProgressBar } from 'primereact/progressbar';
import { Slider } from 'primereact/slider';
import { Rating } from 'primereact/rating';
import { Tooltip } from 'primereact/tooltip';
import { Divider } from 'primereact/divider';
import { ScrollArea } from 'primereact/scrollarea';
import { MeterGroup } from 'primereact/metergroup';
import { useState } from 'react';

export default function Dashboard() {
  const [alertThreshold, setAlertThreshold] = useState(75);
  const [performanceRating, setPerformanceRating] = useState(4);

  const kpiData = [
    {
      title: 'Total Revenue',
      value: '$124,500',
      change: '+12.5%',
      icon: 'pi pi-dollar',
      color: 'bg-green-500',
      tooltip: 'Total revenue for the current month'
    },
    {
      title: 'Active Users',
      value: '8,234',
      change: '+8.2%',
      icon: 'pi pi-users',
      color: 'bg-blue-500',
      tooltip: 'Number of active users in the system'
    },
    {
      title: 'Pending Tasks',
      value: '142',
      change: '-5.3%',
      icon: 'pi pi-list',
      color: 'bg-orange-500',
      tooltip: 'Tasks awaiting completion'
    },
    {
      title: 'System Uptime',
      value: '99.8%',
      change: '+0.2%',
      icon: 'pi pi-server',
      color: 'bg-purple-500',
      tooltip: 'Average system uptime percentage'
    }
  ];

  const teamMembers = [
    { name: 'Amy Elsner', role: 'Project Manager', avatar: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png', notifications: 5 },
    { name: 'Anna Fali', role: 'Developer', avatar: 'https://primefaces.org/cdn/primevue/images/avatar/annafali.png', notifications: 3 },
    { name: 'Asiya Javayant', role: 'Designer', avatar: 'https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png', notifications: 2 },
    { name: 'Onyama Limba', role: 'QA Engineer', avatar: 'https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png', notifications: 0 }
  ];

  const projectProgress = [
    { name: 'Website Redesign', progress: 85, status: 'On Track' },
    { name: 'Mobile App', progress: 60, status: 'In Progress' },
    { name: 'API Integration', progress: 95, status: 'Nearly Complete' },
    { name: 'Security Audit', progress: 40, status: 'Needs Attention' }
  ];

  const meterData = [
    { label: 'Completed', value: 45, color: 'var(--p-button-success-background)' },
    { label: 'In Progress', value: 30, color: 'var(--p-button-info-background)' },
    { label: 'Pending', value: 15, color: 'var(--p-button-warn-background)' },
    { label: 'Blocked', value: 10, color: 'var(--p-button-danger-background)' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-surface-900 dark:text-white">Dashboard Overview</h1>
          <p className="text-surface-600 dark:text-surface-400 mt-1">Monitor your key performance indicators</p>
        </div>
        <div className="flex gap-2">
          <Button severity="secondary">
            <i className="pi pi-refresh" />
            Refresh
          </Button>
          <Button>
            <i className="pi pi-download" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <Card.Body>
              <Card.Content>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Tooltip side="top">
                        <Tooltip.Trigger>
                          <div className={`${kpi.color} text-white rounded-lg p-2 inline-flex`}>
                            <i className={kpi.icon} />
                          </div>
                        </Tooltip.Trigger>
                        <Tooltip.Portal>
                          <Tooltip.Content>
                            {kpi.tooltip}
                            <Tooltip.Arrow />
                          </Tooltip.Content>
                        </Tooltip.Portal>
                      </Tooltip>
                    </div>
                    <p className="text-surface-600 dark:text-surface-400 text-sm mb-1">{kpi.title}</p>
                    <p className="text-2xl font-bold text-surface-900 dark:text-white">{kpi.value}</p>
                    <Badge
                      severity={kpi.change.startsWith('+') ? 'success' : 'danger'}
                      className="mt-2"
                    >
                      {kpi.change}
                    </Badge>
                  </div>
                </div>
              </Card.Content>
            </Card.Body>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Panel>
            <Panel.Header>
              <Panel.Title>Project Progress</Panel.Title>
            </Panel.Header>
            <Panel.Content>
              <div className="space-y-4">
                {projectProgress.map((project, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <span className="font-semibold text-surface-900 dark:text-white">{project.name}</span>
                        <Badge severity={project.progress > 80 ? 'success' : project.progress > 50 ? 'info' : 'warn'} className="ml-2">
                          {project.status}
                        </Badge>
                      </div>
                      <span className="text-sm text-surface-600 dark:text-surface-400">{project.progress}%</span>
                    </div>
                    <ProgressBar value={project.progress}>
                      <ProgressBar.Track>
                        <ProgressBar.Indicator />
                      </ProgressBar.Track>
                    </ProgressBar>
                  </div>
                ))}
              </div>
            </Panel.Content>
          </Panel>

          <div className="mt-6">
            <Panel>
              <Panel.Header>
                <Panel.Title>Task Distribution</Panel.Title>
              </Panel.Header>
              <Panel.Content>
                <MeterGroup>
                  <MeterGroup.Meters>
                    {meterData.map((item, index) => (
                      <MeterGroup.Meter key={`meter_${index}`} index={index} value={item.value} />
                    ))}
                  </MeterGroup.Meters>
                  <MeterGroup.Labels>
                    {meterData.map((item, index) => (
                      <MeterGroup.Label key={`label_${index}`}>
                        <MeterGroup.Marker index={index} />
                        <MeterGroup.Text>
                          {item.label} ({item.value}%)
                        </MeterGroup.Text>
                      </MeterGroup.Label>
                    ))}
                  </MeterGroup.Labels>
                </MeterGroup>
              </Panel.Content>
            </Panel>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <Card.Body>
              <Card.Caption>
                <Card.Title>Team Members</Card.Title>
              </Card.Caption>
              <Card.Content>
                <ScrollArea style={{ width: '100%', height: '300px' }} className="rounded-lg">
                  <ScrollArea.Viewport>
                    <ScrollArea.Content>
                      <div className="space-y-3 p-4">
                    {teamMembers.map((member, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-lg transition-colors">
                        <Badge.Overlay>
                          <Avatar size="large" shape="circle">
                            <Avatar.Image src={member.avatar} />
                            <Avatar.Fallback>{member.name.split(' ').map(n => n[0]).join('')}</Avatar.Fallback>
                          </Avatar>
                          {member.notifications > 0 && (
                            <Badge shape="circle" severity="danger">{member.notifications}</Badge>
                          )}
                        </Badge.Overlay>
                        <div className="flex-1">
                          <p className="font-semibold text-surface-900 dark:text-white">{member.name}</p>
                          <p className="text-sm text-surface-600 dark:text-surface-400">{member.role}</p>
                        </div>
                      </div>
                    ))}
                      </div>
                    </ScrollArea.Content>
                  </ScrollArea.Viewport>
                  <ScrollArea.ThumbY />
                </ScrollArea>
              </Card.Content>
            </Card.Body>
          </Card>

          <Card>
            <Card.Body>
              <Card.Caption>
                <Card.Title>Performance Rating</Card.Title>
              </Card.Caption>
              <Card.Content>
                <div className="text-center mb-4">
                  <Rating value={performanceRating} onValueChange={(e: any) => setPerformanceRating(e.value ?? 0)}>
                    <Rating.Option />
                  </Rating>
                  <p className="text-sm text-surface-600 dark:text-surface-400 mt-2">
                    Current rating: {performanceRating}/5
                  </p>
                </div>
                <Divider />
                <div className="mt-4">
                  <label className="text-sm font-semibold text-surface-700 dark:text-surface-300 block mb-2">
                    Alert Threshold: {alertThreshold}%
                  </label>
                  <Slider value={alertThreshold} onValueChange={(e: any) => setAlertThreshold(e.value as number)} min={0} max={100}>
                    <Slider.Range />
                    <Slider.Thumb />
                  </Slider>
                  <p className="text-xs text-surface-600 dark:text-surface-400 mt-2">
                    Set the threshold for system alerts
                  </p>
                </div>
              </Card.Content>
            </Card.Body>
          </Card>
        </div>
      </div>

      <Accordion className="mt-6">
        <Accordion.Panel value="1">
          <Accordion.Header>
            Analytics & Reports
            <Accordion.HeaderIndicator />
          </Accordion.Header>
          <Accordion.Content>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
              <div className="text-center">
                <i className="pi pi-chart-line text-4xl text-blue-500 mb-2" />
                <h4 className="font-semibold text-surface-900 dark:text-white">Revenue Trend</h4>
                <p className="text-sm text-surface-600 dark:text-surface-400">Track revenue over time with detailed analytics and forecasting</p>
              </div>
              <div className="text-center">
                <i className="pi pi-chart-bar text-4xl text-green-500 mb-2" />
                <h4 className="font-semibold text-surface-900 dark:text-white">User Engagement</h4>
                <p className="text-sm text-surface-600 dark:text-surface-400">Monitor user activity and engagement metrics</p>
              </div>
              <div className="text-center">
                <i className="pi pi-chart-pie text-4xl text-orange-500 mb-2" />
                <h4 className="font-semibold text-surface-900 dark:text-white">Resource Usage</h4>
                <p className="text-sm text-surface-600 dark:text-surface-400">View system resource utilization and optimization opportunities</p>
              </div>
            </div>
          </Accordion.Content>
        </Accordion.Panel>

        <Accordion.Panel value="2">
          <Accordion.Header>
            System Notifications
            <Accordion.HeaderIndicator />
          </Accordion.Header>
          <Accordion.Content>
            <div className="space-y-3 p-4">
              <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <i className="pi pi-info-circle text-blue-500 text-xl mt-1" />
                <div>
                  <p className="font-semibold text-surface-900 dark:text-white">System Update Available</p>
                  <p className="text-sm text-surface-600 dark:text-surface-400">A new version is ready to install</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <i className="pi pi-check-circle text-green-500 text-xl mt-1" />
                <div>
                  <p className="font-semibold text-surface-900 dark:text-white">Backup Completed</p>
                  <p className="text-sm text-surface-600 dark:text-surface-400">Daily backup completed successfully</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                <i className="pi pi-exclamation-triangle text-orange-500 text-xl mt-1" />
                <div>
                  <p className="font-semibold text-surface-900 dark:text-white">High CPU Usage Detected</p>
                  <p className="text-sm text-surface-600 dark:text-surface-400">CPU usage exceeded 85% threshold</p>
                </div>
              </div>
            </div>
          </Accordion.Content>
        </Accordion.Panel>

        <Accordion.Panel value="3">
          <Accordion.Header>
            Recent Activity
            <Accordion.HeaderIndicator />
          </Accordion.Header>
          <Accordion.Content>
            <div className="space-y-3 p-4">
              <div className="flex items-center gap-3 pb-3 border-b border-surface-200 dark:border-surface-700">
                <Avatar size="normal" shape="circle">
                  <Avatar.Fallback>JD</Avatar.Fallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm text-surface-900 dark:text-white">John Doe updated project timeline</p>
                  <p className="text-xs text-surface-600 dark:text-surface-400">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pb-3 border-b border-surface-200 dark:border-surface-700">
                <Avatar size="normal" shape="circle">
                  <Avatar.Fallback>SM</Avatar.Fallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm text-surface-900 dark:text-white">Sarah Miller completed 5 tasks</p>
                  <p className="text-xs text-surface-600 dark:text-surface-400">4 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Avatar size="normal" shape="circle">
                  <Avatar.Fallback>TW</Avatar.Fallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm text-surface-900 dark:text-white">Tom Wilson added new team member</p>
                  <p className="text-xs text-surface-600 dark:text-surface-400">6 hours ago</p>
                </div>
              </div>
            </div>
          </Accordion.Content>
        </Accordion.Panel>
      </Accordion>
    </div>
  );
}
