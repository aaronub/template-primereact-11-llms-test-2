import { useState } from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';
import { Chip } from 'primereact/chip';
import { Dialog } from 'primereact/dialog';
import { Carousel } from 'primereact/carousel';
import { InputText } from 'primereact/inputtext';

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  likes: number;
  views: number;
  uploadDate: string;
}

export default function ContentGallery() {
  const [items] = useState<GalleryItem[]>([
    {
      id: 1,
      title: 'Mountain Landscape',
      description: 'Breathtaking view of mountain ranges at sunset',
      image: 'https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Nature',
      tags: ['mountains', 'sunset', 'landscape'],
      likes: 234,
      views: 1523,
      uploadDate: '2024-01-15'
    },
    {
      id: 2,
      title: 'City Skyline',
      description: 'Modern city architecture and urban development',
      image: 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Urban',
      tags: ['city', 'architecture', 'skyline'],
      likes: 189,
      views: 987,
      uploadDate: '2024-01-18'
    },
    {
      id: 3,
      title: 'Ocean Waves',
      description: 'Peaceful ocean waves on a sunny beach',
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Nature',
      tags: ['ocean', 'beach', 'waves'],
      likes: 312,
      views: 2145,
      uploadDate: '2024-01-20'
    },
    {
      id: 4,
      title: 'Forest Path',
      description: 'Serene forest trail surrounded by tall trees',
      image: 'https://images.pexels.com/photos/147411/italy-mountains-dawn-daybreak-147411.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Nature',
      tags: ['forest', 'trees', 'trail'],
      likes: 267,
      views: 1834,
      uploadDate: '2024-01-22'
    },
    {
      id: 5,
      title: 'Modern Office',
      description: 'Contemporary workspace with natural lighting',
      image: 'https://images.pexels.com/photos/380768/pexels-photo-380768.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Business',
      tags: ['office', 'workspace', 'modern'],
      likes: 156,
      views: 745,
      uploadDate: '2024-01-25'
    },
    {
      id: 6,
      title: 'Coffee Culture',
      description: 'Artisan coffee and cafe atmosphere',
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Lifestyle',
      tags: ['coffee', 'cafe', 'lifestyle'],
      likes: 421,
      views: 2891,
      uploadDate: '2024-01-28'
    },
    {
      id: 7,
      title: 'Technology Hub',
      description: 'Modern technology and digital workspace',
      image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Technology',
      tags: ['tech', 'digital', 'innovation'],
      likes: 198,
      views: 1123,
      uploadDate: '2024-02-01'
    },
    {
      id: 8,
      title: 'Desert Dunes',
      description: 'Golden sand dunes under clear blue skies',
      image: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Nature',
      tags: ['desert', 'sand', 'dunes'],
      likes: 289,
      views: 1567,
      uploadDate: '2024-02-05'
    },
    {
      id: 9,
      title: 'Urban Street Art',
      description: 'Colorful street art in metropolitan area',
      image: 'https://images.pexels.com/photos/1134166/pexels-photo-1134166.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Art',
      tags: ['art', 'urban', 'street'],
      likes: 345,
      views: 2234,
      uploadDate: '2024-02-08'
    }
  ]);

  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(items.map(item => item.category)))];

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategorySeverity = (category: string) => {
    const severities: Record<string, any> = {
      'Nature': 'success',
      'Urban': 'info',
      'Business': 'warn',
      'Lifestyle': 'help',
      'Technology': 'secondary',
      'Art': 'danger'
    };
    return severities[category] || 'info';
  };

  const handleViewItem = (item: GalleryItem) => {
    setSelectedItem(item);
    setShowDialog(true);
  };

  const itemTemplate = (item: GalleryItem) => {
    return (
      <div className="px-2">
        <Card className="h-full">
          <Card.Body>
            <Card.Content>
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
              <h3 className="font-semibold text-surface-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-sm text-surface-600 dark:text-surface-400">{item.description}</p>
            </Card.Content>
          </Card.Body>
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-surface-900 dark:text-white">Content Gallery</h1>
          <p className="text-surface-600 dark:text-surface-400 mt-1">Browse and manage media content</p>
        </div>
        <Button>
          <i className="pi pi-upload" />
          Upload
        </Button>
      </div>

      <Card>
        <Card.Body>
          <Card.Content>
            <div className="space-y-4 mb-6">
              <div className="relative">
                <i className="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
                <InputText
                  value={searchTerm}
                  onChange={(e: any) => setSearchTerm(e.target.value)}
                  placeholder="Search by title, description, or tags..."
                  className="w-full pl-10"
                />
              </div>

              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Chip
                    key={category}
                    label={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-contrast'
                        : 'bg-surface-100 dark:bg-surface-800 text-surface-700 dark:text-surface-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-surface-900 dark:text-white mb-4">Featured Content</h2>
              <Carousel
                value={items.slice(0, 5)}
                numVisible={3}
                numScroll={1}
                itemTemplate={itemTemplate}
                responsiveOptions={[
                  { breakpoint: '1024px', numVisible: 2, numScroll: 1 },
                  { breakpoint: '768px', numVisible: 1, numScroll: 1 }
                ]}
              />
            </div>

            <h2 className="text-xl font-semibold text-surface-900 dark:text-white mb-4">All Content</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <Card
                  key={item.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleViewItem(item)}
                >
                  <Card.Body>
                    <Card.Content>
                      <div className="relative mb-4">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <Tag
                          severity={getCategorySeverity(item.category)}
                          className="absolute top-2 right-2"
                        >
                          {item.category}
                        </Tag>
                      </div>

                      <h3 className="font-semibold text-surface-900 dark:text-white mb-2">{item.title}</h3>
                      <p className="text-sm text-surface-600 dark:text-surface-400 mb-3 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {item.tags.map((tag, index) => (
                          <Chip key={index} label={tag} className="text-xs" />
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm text-surface-600 dark:text-surface-400">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <i className="pi pi-heart" />
                            <span>{item.likes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <i className="pi pi-eye" />
                            <span>{item.views}</span>
                          </div>
                        </div>
                        <Button
                          size="small"
                          severity="secondary"
                          variant="text"
                          iconOnly
                        >
                          <i className="pi pi-ellipsis-v" />
                        </Button>
                      </div>
                    </Card.Content>
                  </Card.Body>
                </Card>
              ))}
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <i className="pi pi-images text-6xl text-surface-300 dark:text-surface-600 mb-4" />
                <p className="text-surface-600 dark:text-surface-400">No content found matching your criteria</p>
              </div>
            )}
          </Card.Content>
        </Card.Body>
      </Card>

      <Dialog
        visible={showDialog}
        onHide={() => setShowDialog(false)}
        dismissableMask
        className="w-full max-w-4xl"
      >
        <Dialog.Content>
          {selectedItem && (
            <div className="space-y-4">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-96 object-cover rounded-lg"
              />

              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-surface-900 dark:text-white mb-2">
                      {selectedItem.title}
                    </h3>
                    <Tag severity={getCategorySeverity(selectedItem.category)}>
                      {selectedItem.category}
                    </Tag>
                  </div>
                  <Button severity="secondary" variant="text" iconOnly>
                    <i className="pi pi-heart" />
                  </Button>
                </div>

                <p className="text-surface-700 dark:text-surface-300">{selectedItem.description}</p>

                <div className="flex flex-wrap gap-2">
                  {selectedItem.tags.map((tag, index) => (
                    <Chip key={index} label={`#${tag}`} />
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 py-4 border-y border-surface-200 dark:border-surface-700">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-surface-900 dark:text-white">
                      {selectedItem.likes}
                    </div>
                    <div className="text-sm text-surface-600 dark:text-surface-400">Likes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-surface-900 dark:text-white">
                      {selectedItem.views}
                    </div>
                    <div className="text-sm text-surface-600 dark:text-surface-400">Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-surface-900 dark:text-white">
                      {Math.round((selectedItem.likes / selectedItem.views) * 100)}%
                    </div>
                    <div className="text-sm text-surface-600 dark:text-surface-400">Engagement</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-surface-600 dark:text-surface-400">
                  <span>Uploaded: {selectedItem.uploadDate}</span>
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1">
                    <i className="pi pi-download" />
                    Download
                  </Button>
                  <Button severity="secondary" className="flex-1">
                    <i className="pi pi-share-alt" />
                    Share
                  </Button>
                  <Button severity="danger" variant="outlined" iconOnly>
                    <i className="pi pi-trash" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog>
    </div>
  );
}
