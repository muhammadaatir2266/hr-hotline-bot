'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/admin/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockTenant } from '@/lib/mock-data';
import { Save } from 'lucide-react';

export default function SettingsPage() {
  const [tenant, setTenant] = useState(mockTenant);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    alert('Settings saved successfully!');
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Configure your HR Hotline Bot"
      />

      <Tabs defaultValue="branding" className="space-y-6">
        <TabsList>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="bot">Bot Configuration</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="branding">
          <Card>
            <CardHeader>
              <CardTitle>Branding & Appearance</CardTitle>
              <CardDescription>
                Customize the look and feel of your HR bot
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  value={tenant.name}
                  onChange={(e) => setTenant({ ...tenant, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="botName">Bot Name</Label>
                <Input
                  id="botName"
                  value={tenant.theme.botName}
                  onChange={(e) =>
                    setTenant({
                      ...tenant,
                      theme: { ...tenant.theme, botName: e.target.value },
                    })
                  }
                  placeholder="HR Assistant"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="botAvatar">Bot Avatar (Emoji)</Label>
                <Input
                  id="botAvatar"
                  value={tenant.theme.botAvatar}
                  onChange={(e) =>
                    setTenant({
                      ...tenant,
                      theme: { ...tenant.theme, botAvatar: e.target.value },
                    })
                  }
                  placeholder="🤖"
                  maxLength={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="primaryColor"
                      type="color"
                      value={tenant.theme.primaryColor}
                      onChange={(e) =>
                        setTenant({
                          ...tenant,
                          theme: { ...tenant.theme, primaryColor: e.target.value },
                        })
                      }
                      className="w-20 h-10"
                    />
                    <Input
                      value={tenant.theme.primaryColor}
                      onChange={(e) =>
                        setTenant({
                          ...tenant,
                          theme: { ...tenant.theme, primaryColor: e.target.value },
                        })
                      }
                      placeholder="#2563eb"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="secondaryColor">Secondary Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="secondaryColor"
                      type="color"
                      value={tenant.theme.secondaryColor}
                      onChange={(e) =>
                        setTenant({
                          ...tenant,
                          theme: { ...tenant.theme, secondaryColor: e.target.value },
                        })
                      }
                      className="w-20 h-10"
                    />
                    <Input
                      value={tenant.theme.secondaryColor}
                      onChange={(e) =>
                        setTenant({
                          ...tenant,
                          theme: { ...tenant.theme, secondaryColor: e.target.value },
                        })
                      }
                      placeholder="#7c3aed"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="logo">Logo URL</Label>
                <Input
                  id="logo"
                  value={tenant.theme.logo}
                  onChange={(e) =>
                    setTenant({
                      ...tenant,
                      theme: { ...tenant.theme, logo: e.target.value },
                    })
                  }
                  placeholder="https://example.com/logo.png"
                />
                <p className="text-xs text-muted-foreground">
                  Upload your logo to a CDN and paste the URL here
                </p>
              </div>

              <div className="pt-4">
                <Button onClick={handleSave} disabled={saving}>
                  <Save className="mr-2 h-4 w-4" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bot">
          <Card>
            <CardHeader>
              <CardTitle>Bot Configuration</CardTitle>
              <CardDescription>
                Configure bot behavior and responses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="confidenceThreshold">Confidence Threshold</Label>
                <Input
                  id="confidenceThreshold"
                  type="number"
                  min="0"
                  max="1"
                  step="0.01"
                  defaultValue="0.7"
                />
                <p className="text-xs text-muted-foreground">
                  Minimum confidence score (0-1) before escalating to human
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxTokens">Max Response Tokens</Label>
                <Input
                  id="maxTokens"
                  type="number"
                  defaultValue="500"
                />
                <p className="text-xs text-muted-foreground">
                  Maximum length of bot responses
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="systemPrompt">System Prompt</Label>
                <textarea
                  id="systemPrompt"
                  className="w-full min-h-[200px] p-3 border rounded-md"
                  defaultValue={`You are the ${tenant.name} HR Help Bot. Answer using only the provided context and tools. When policy is referenced, cite the document title and last updated date. If unsure or the topic is sensitive (harassment, discrimination, medical, legal), ask a brief clarifying question or escalate via open_ticket. Avoid legal advice. Redact PII in outputs. Always offer a human option.`}
                />
              </div>

              <div className="pt-4">
                <Button onClick={handleSave} disabled={saving}>
                  <Save className="mr-2 h-4 w-4" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Zendesk Integration</CardTitle>
                <CardDescription>
                  Connect to Zendesk for ticket management
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="zendeskSubdomain">Zendesk Subdomain</Label>
                  <Input
                    id="zendeskSubdomain"
                    placeholder="your-company"
                  />
                  <p className="text-xs text-muted-foreground">
                    From your-company.zendesk.com
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zendeskEmail">Zendesk Email</Label>
                  <Input
                    id="zendeskEmail"
                    type="email"
                    placeholder="admin@company.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zendeskToken">API Token</Label>
                  <Input
                    id="zendeskToken"
                    type="password"
                    placeholder="••••••••••••••••"
                  />
                </div>

                <Button onClick={handleSave} disabled={saving}>
                  <Save className="mr-2 h-4 w-4" />
                  {saving ? 'Saving...' : 'Save Integration'}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>
                  Configure email alerts for escalations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="notificationEmail">Notification Email</Label>
                  <Input
                    id="notificationEmail"
                    type="email"
                    placeholder="hr@company.com"
                  />
                  <p className="text-xs text-muted-foreground">
                    Receive ticket notifications at this address
                  </p>
                </div>

                <Button onClick={handleSave} disabled={saving}>
                  <Save className="mr-2 h-4 w-4" />
                  {saving ? 'Saving...' : 'Save Settings'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}


