import { MainLayout } from '@/components/layout/main-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function SettingsPage() {
  return (
    <MainLayout pageTitle="Settings">
      <div className="mx-auto grid w-full max-w-6xl gap-6">
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Configure general application settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="scan-frequency">Scan Frequency</Label>
                        <Select defaultValue="daily">
                            <SelectTrigger id="scan-frequency">
                                <SelectValue placeholder="Select frequency" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="manual">Manual</SelectItem>
                                <SelectItem value="hourly">Hourly</SelectItem>
                                <SelectItem value="daily">Daily</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="network-type">Network Type</Label>
                        <Select defaultValue="office">
                            <SelectTrigger id="network-type">
                                <SelectValue placeholder="Select network type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="home">Home</SelectItem>
                                <SelectItem value="office">Office</SelectItem>
                                <SelectItem value="lab">Lab</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Manage how you receive alerts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="email-alerts">Email Alerts</Label>
                        <Switch id="email-alerts" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="in-app-alerts">In-app Alerts</Label>
                        <Switch id="in-app-alerts" defaultChecked />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="alert-threshold">Alert Threshold</Label>
                        <Select defaultValue="high">
                            <SelectTrigger id="alert-threshold">
                                <SelectValue placeholder="Select threshold" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="critical">Critical only</SelectItem>
                                <SelectItem value="high">High and above</SelectItem>
                                <SelectItem value="all">All</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>User Profile & API</CardTitle>
                <CardDescription>Manage your account and API access.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input id="username" defaultValue="SOC Analyst" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="password">New Password</Label>
                    <Input id="password" type="password" />
                </div>
                <Separator />
                <div className="space-y-2">
                    <Label>API Key</Label>
                    <div className="flex items-center gap-2">
                        <Input readOnly value="********************abcd" />
                        <Button variant="secondary">Revoke</Button>
                        <Button>Generate New</Button>
                    </div>
                </div>
            </CardContent>
        </Card>

        <div className="flex justify-end">
            <Button>Save Changes</Button>
        </div>
      </div>
    </MainLayout>
  );
}
