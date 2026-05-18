import { Head, useForm } from '@inertiajs/react';
import { Save, Settings as SettingsIcon } from 'lucide-react';
import AdminLayout from '@/layouts/admin/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import admin from '@/routes/admin';
import { useState, useEffect } from 'react';

export default function SettingsIndex({ settings }: { settings: any }) {
    const [formData, setFormData] = useState<any>({});

    useEffect(() => {
        // Initialize form data from settings
        const initialData: any = {};
        Object.keys(settings).forEach((group) => {
            settings[group].forEach((setting: any) => {
                initialData[setting.key] = setting.type === 'boolean' 
                    ? setting.value === '1' || setting.value === 'true'
                    : setting.value;
            });
        });
        setFormData(initialData);
    }, [settings]);

    const { post, processing } = useForm();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const settingsArray = Object.keys(formData).map((key) => {
            // Find the setting to get its type and group
            let type = 'string';
            let group = 'general';
            
            Object.keys(settings).forEach((grp) => {
                const found = settings[grp].find((s: any) => s.key === key);
                if (found) {
                    type = found.type;
                    group = found.group;
                }
            });

            return {
                key,
                value: formData[key],
                type,
                group,
            };
        });

        post(admin.settings.update().url, {
            data: { settings: settingsArray },
            preserveScroll: true,
        });
    };

    const handleChange = (key: string, value: any) => {
        setFormData((prev: any) => ({ ...prev, [key]: value }));
    };

    const renderSettingInput = (setting: any) => {
        const value = formData[setting.key] ?? setting.value;

        switch (setting.type) {
            case 'boolean':
                return (
                    <div className="flex items-center justify-between">
                        <Label htmlFor={setting.key} className="text-base">
                            {setting.key.split('_').map((word: string) => 
                                word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                        </Label>
                        <Switch
                            id={setting.key}
                            checked={value === true || value === '1' || value === 'true'}
                            onCheckedChange={(checked) => handleChange(setting.key, checked)}
                        />
                    </div>
                );
            case 'integer':
                return (
                    <div className="space-y-2">
                        <Label htmlFor={setting.key}>
                            {setting.key.split('_').map((word: string) => 
                                word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                        </Label>
                        <Input
                            id={setting.key}
                            type="number"
                            value={value || ''}
                            onChange={(e) => handleChange(setting.key, parseInt(e.target.value))}
                        />
                    </div>
                );
            case 'json':
                return (
                    <div className="space-y-2">
                        <Label htmlFor={setting.key}>
                            {setting.key.split('_').map((word: string) => 
                                word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                        </Label>
                        <Textarea
                            id={setting.key}
                            value={typeof value === 'object' ? JSON.stringify(value, null, 2) : value || ''}
                            onChange={(e) => {
                                try {
                                    handleChange(setting.key, JSON.parse(e.target.value));
                                } catch {
                                    handleChange(setting.key, e.target.value);
                                }
                            }}
                            rows={5}
                        />
                    </div>
                );
            default:
                return (
                    <div className="space-y-2">
                        <Label htmlFor={setting.key}>
                            {setting.key.split('_').map((word: string) => 
                                word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                        </Label>
                        <Input
                            id={setting.key}
                            type="text"
                            value={value || ''}
                            onChange={(e) => handleChange(setting.key, e.target.value)}
                        />
                    </div>
                );
        }
    };

    return (
        <>
            <Head title="Settings" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Settings</h1>
                        <p className="text-muted-foreground">
                            Manage your application settings and configurations
                        </p>
                    </div>
                    <Button onClick={handleSubmit} disabled={processing}>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                    </Button>
                </div>

                <form onSubmit={handleSubmit}>
                    <Tabs defaultValue={Object.keys(settings)[0] || 'general'} className="space-y-6">
                        <TabsList>
                            {Object.keys(settings).map((group) => (
                                <TabsTrigger key={group} value={group} className="capitalize">
                                    {group}
                                </TabsTrigger>
                            ))}
                        </TabsList>

                        {Object.keys(settings).map((group) => (
                            <TabsContent key={group} value={group} className="space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="capitalize">{group} Settings</CardTitle>
                                        <CardDescription>
                                            Configure {group} related settings for your application
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        {settings[group].map((setting: any) => (
                                            <div key={setting.id}>
                                                {renderSettingInput(setting)}
                                            </div>
                                        ))}
                                        
                                        {settings[group].length === 0 && (
                                            <p className="text-center text-muted-foreground py-8">
                                                No settings available in this group
                                            </p>
                                        )}
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        ))}
                    </Tabs>
                </form>

                {Object.keys(settings).length === 0 && (
                    <Card>
                        <CardContent className="py-12">
                            <div className="text-center">
                                <SettingsIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                                <h3 className="text-lg font-semibold mb-2">No Settings Found</h3>
                                <p className="text-muted-foreground">
                                    Settings will appear here once they are created in the database.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                )}
                </div>
            </div>
        </>
    );
}

SettingsIndex.layout = (page: React.ReactNode) => (
    <AdminLayout children={page} />
);
