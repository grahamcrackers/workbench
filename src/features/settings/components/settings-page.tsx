import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Header } from "@/components/layouts/header";
import { User, Bell, Shield, Palette } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function SettingsPage() {
    const { setTheme } = useTheme();
    return (
        <div className="flex h-full flex-col">
            <Header title="Settings" />

            <div className="flex-1 overflow-y-auto p-6">
                <div className="mx-auto max-w-4xl space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                <CardTitle>Profile</CardTitle>
                            </div>
                            <CardDescription>Manage your profile information</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Name</label>
                                <Input defaultValue="John Doe" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Email</label>
                                <Input type="email" defaultValue="john@example.com" />
                            </div>
                            <Button>Save Changes</Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Palette className="h-5 w-5" />
                                <CardTitle>Appearance</CardTitle>
                            </div>
                            <CardDescription>Customize how the app looks</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Theme</label>
                                <div className="flex gap-3">
                                    <Button variant="outline" className="flex-1" onClick={() => setTheme("light")}>
                                        Light
                                    </Button>
                                    <Button variant="outline" className="flex-1" onClick={() => setTheme("dark")}>
                                        Dark
                                    </Button>
                                    <Button variant="outline" className="flex-1" onClick={() => setTheme("system")}>
                                        System
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Bell className="h-5 w-5" />
                                <CardTitle>Notifications</CardTitle>
                            </div>
                            <CardDescription>Manage your notification preferences</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-gray-900">Email notifications</p>
                                    <p className="text-sm text-gray-500">Receive email updates about your projects</p>
                                </div>
                                <input type="checkbox" defaultChecked className="h-4 w-4" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-gray-900">Issue updates</p>
                                    <p className="text-sm text-gray-500">Get notified when issues are updated</p>
                                </div>
                                <input type="checkbox" defaultChecked className="h-4 w-4" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Shield className="h-5 w-5" />
                                <CardTitle>Security</CardTitle>
                            </div>
                            <CardDescription>Manage your security settings</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">Change Password</label>
                                <Button variant="outline">Update Password</Button>
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Two-Factor Authentication
                                </label>
                                <Button variant="outline">Enable 2FA</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
