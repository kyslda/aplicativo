import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Package, User, Settings as SettingsIcon, LogOut } from 'lucide-react';

export default function AccountPage() {
  const [profile, setProfile] = useState({ name: 'Alex Doe', email: 'alex@example.com' });

  const orders = [
    { id: 'OBS-48291', date: 'Oct 12, 2023', total: 1249.80, status: 'Delivered', items: 2 },
    { id: 'OBS-59302', date: 'Nov 05, 2023', total: 349.90, status: 'In Transit', items: 1 },
    { id: 'OBS-61044', date: 'Dec 02, 2023', total: 899.90, status: 'Processing', items: 1 },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-widest mb-2">My Account</h1>
            <p className="text-muted-foreground">Welcome back, {profile.name}</p>
          </div>
          <Button variant="outline" className="rounded-none uppercase tracking-widest text-xs font-bold w-full md:w-auto">
            <LogOut size={16} className="mr-2" /> Sign Out
          </Button>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="w-full justify-start h-auto p-0 bg-transparent border-b border-border rounded-none mb-8">
            <TabsTrigger value="profile" className="rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground uppercase tracking-widest font-bold py-4 px-6">
              <User size={16} className="mr-2 hidden sm:block" /> Profile
            </TabsTrigger>
            <TabsTrigger value="orders" className="rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground uppercase tracking-widest font-bold py-4 px-6">
              <Package size={16} className="mr-2 hidden sm:block" /> Orders
            </TabsTrigger>
            <TabsTrigger value="settings" className="rounded-none data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-foreground uppercase tracking-widest font-bold py-4 px-6">
              <SettingsIcon size={16} className="mr-2 hidden sm:block" /> Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="animate-in fade-in duration-500">
            <div className="glass p-6 md:p-8 max-w-2xl">
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-2xl font-black uppercase">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </div>
                <Button variant="outline" className="rounded-none uppercase tracking-widest text-xs">Change Avatar</Button>
              </div>

              <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="rounded-none bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="rounded-none bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone (Optional)</Label>
                    <Input placeholder="+55" className="rounded-none bg-background" />
                  </div>
                </div>
                <Button type="submit" className="rounded-none uppercase tracking-widest font-bold">Save Changes</Button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="orders" className="animate-in fade-in duration-500">
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="glass p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold mb-1">{order.id}</h3>
                    <p className="text-sm text-muted-foreground">{order.date} • {order.items} item{order.items > 1 ? 's' : ''}</p>
                  </div>
                  <div className="flex flex-col md:items-end gap-2">
                    <span className="font-bold">R$ {order.total.toFixed(2).replace('.', ',')}</span>
                    <Badge variant={order.status === 'Delivered' ? 'default' : order.status === 'In Transit' ? 'secondary' : 'outline'} className="uppercase tracking-widest text-[10px] rounded-none">
                      {order.status}
                    </Badge>
                  </div>
                  <Button variant="outline" className="rounded-none uppercase tracking-widest text-xs w-full md:w-auto mt-4 md:mt-0">View Details</Button>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="animate-in fade-in duration-500">
            <div className="glass p-6 md:p-8 max-w-2xl space-y-8">
              <div>
                <h3 className="font-bold uppercase tracking-widest mb-4">Notifications</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Order Updates</Label>
                      <p className="text-sm text-muted-foreground">Receive SMS and email updates regarding your orders.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base">Promotions & News</Label>
                      <p className="text-sm text-muted-foreground">Get notified about new drops and exclusive sales.</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </div>
              
              <div className="pt-6 border-t border-border">
                <h3 className="font-bold uppercase tracking-widest mb-4 text-destructive">Danger Zone</h3>
                <p className="text-sm text-muted-foreground mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                <Button variant="destructive" className="rounded-none uppercase tracking-widest text-xs font-bold">Delete Account</Button>
              </div>
            </div>
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}
