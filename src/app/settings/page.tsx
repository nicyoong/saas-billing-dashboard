"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup";
import { Checkbox, CheckboxLabel } from "@/components/ui/Checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { Save, RotateCcw } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      <SectionHeading
        eyebrow="Configuration"
        title="Settings"
        subtitle="Manage your RevenueOps instance and billing preferences"
      />

      <Tabs defaultValue="billing" className="space-y-6">
        <TabsList className="bg-surface-muted border border-border">
          <TabsTrigger value="billing">Billing & Taxes</TabsTrigger>
          <TabsTrigger value="dunning">Dunning Rules</TabsTrigger>
          <TabsTrigger value="team">Team & Access</TabsTrigger>
          <TabsTrigger value="api">API & Webhooks</TabsTrigger>
        </TabsList>

        {/* Billing & Taxes */}
        <TabsContent value="billing">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="company-name">Company Name</Label>
                  <Input id="company-name" defaultValue="Acme SaaS, Inc." className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="company-ein">Tax ID / EIN</Label>
                  <Input id="company-ein" defaultValue="XX-XXXXXXX" className="mt-1.5 font-mono" />
                </div>
                <div>
                  <Label htmlFor="billing-address">Billing Address</Label>
                  <Input id="billing-address" defaultValue="123 Market St, Suite 400" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="billing-country">Country</Label>
                  <Select defaultValue="US">
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="US">United States</SelectItem>
                      <SelectItem value="GB">United Kingdom</SelectItem>
                      <SelectItem value="DE">Germany</SelectItem>
                      <SelectItem value="JP">Japan</SelectItem>
                      <SelectItem value="AU">Australia</SelectItem>
                      <SelectItem value="MY">Malaysia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="primary" size="sm" className="gap-2">
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tax Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Default Tax Rate</Label>
                  <RadioGroup defaultValue="none" className="mt-2 space-y-2">
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="none" id="tax-none" />
                      <CheckboxLabel htmlFor="tax-none">No tax (tax-exempt)</CheckboxLabel>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="flat" id="tax-flat" />
                      <CheckboxLabel htmlFor="tax-flat">Flat rate</CheckboxLabel>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="tiered" id="tax-tiered" />
                      <CheckboxLabel htmlFor="tax-tiered">Tiered by region</CheckboxLabel>
                    </div>
                  </RadioGroup>
                </div>
                <div>
                  <Label htmlFor="vat-rate">VAT Rate (%)</Label>
                  <Input id="vat-rate" type="number" defaultValue="0" className="mt-1.5 font-mono" />
                </div>
                <div>
                  <Label htmlFor="tax-included">Tax Inclusion</Label>
                  <Select defaultValue="exclusive">
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exclusive">Exclusive (tax added at checkout)</SelectItem>
                      <SelectItem value="inclusive">Inclusive (tax already in price)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="primary" size="sm" className="gap-2">
                    <Save className="h-4 w-4" />
                    Save Tax Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Dunning Rules */}
        <TabsContent value="dunning">
          <Card>
            <CardHeader>
              <CardTitle>Dunning Management Rules</CardTitle>
              <p className="text-sm text-gray-400">Configure automated payment retry and customer notification behavior</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="retry-attempts">Max Retry Attempts</Label>
                  <Input id="retry-attempts" type="number" defaultValue="3" className="mt-1.5 font-mono" />
                </div>
                <div>
                  <Label htmlFor="retry-interval">Retry Interval</Label>
                  <Select defaultValue="3d">
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1d">1 day</SelectItem>
                      <SelectItem value="3d">3 days</SelectItem>
                      <SelectItem value="7d">7 days</SelectItem>
                      <SelectItem value="14d">14 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Dunning Email Sequence</Label>
                <div className="mt-2 space-y-2">
                  {[
                    { day: "Day 1", subject: "Payment Failed — Action Required", template: "friendly-remind" },
                    { day: "Day 3", subject: "Second Notice: Payment Update Needed", template: "firm-remind" },
                    { day: "Day 7", subject: "Final Notice: Subscription at Risk", template: "urgent" },
                    { day: "Day 14", subject: "Account Suspension Warning", template: "suspension" },
                  ].map((email) => (
                    <div key={email.day} className="flex items-center gap-3 p-3 rounded-md bg-surface-muted border border-border">
                      <span className="text-xs font-mono text-gray-400 w-12">{email.day}</span>
                      <span className="text-sm text-foreground flex-1">{email.subject}</span>
                      <Select defaultValue={email.template}>
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="friendly-remind">Friendly Reminder</SelectItem>
                          <SelectItem value="firm-remind">Firm Reminder</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                          <SelectItem value="suspension">Suspension Warning</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <Label>Auto-Suspend Behavior</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox id="auto-suspend" />
                    <CheckboxLabel htmlFor="auto-suspend">Suspend account after max dunning attempts</CheckboxLabel>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="notify-on-suspend" defaultChecked />
                    <CheckboxLabel htmlFor="notify-on-suspend">Send suspension notification email</CheckboxLabel>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="restore-on-payment" defaultChecked />
                    <CheckboxLabel htmlFor="restore-on-payment">Auto-restore on successful payment</CheckboxLabel>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="primary" size="sm" className="gap-2">
                  <Save className="h-4 w-4" />
                  Save Dunning Rules
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team & Access */}
        <TabsContent value="team">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <p className="text-sm text-gray-400">Manage user access and permissions</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: "Sarah Chen", email: "sarah.chen@revenueops.com", role: "Finance Admin", status: "Active" },
                  { name: "Marcus Johnson", email: "marcus.j@revenueops.com", role: "Revenue Analyst", status: "Active" },
                  { name: "Emily Park", email: "emily.park@revenueops.com", role: "Viewer", status: "Active" },
                ].map((member) => (
                  <div key={member.email} className="flex items-center justify-between p-3 rounded-md bg-surface-muted border border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-mono font-bold text-primary">
                        {member.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{member.name}</p>
                        <p className="text-xs text-gray-500">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-400">{member.role}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{member.status}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm">+ Invite Member</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API & Webhooks */}
        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>API Keys & Webhooks</CardTitle>
              <p className="text-sm text-gray-400">Manage integrations and automated event notifications</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Live API Key</Label>
                <div className="flex gap-2 mt-1.5">
                  <Input
                    defaultValue="sk_live_••••••••••••••••7x9k"
                    readOnly
                    className="font-mono"
                  />
                  <Button variant="outline" size="sm">Copy</Button>
                </div>
              </div>
              <div>
                <Label>Test API Key</Label>
                <div className="flex gap-2 mt-1.5">
                  <Input
                    defaultValue="sk_test_••••••••••••••••2m4p"
                    readOnly
                    className="font-mono"
                  />
                  <Button variant="outline" size="sm">Copy</Button>
                </div>
              </div>
              <div>
                <Label>Webhook Endpoints</Label>
                <div className="mt-2 space-y-2">
                  {[
                    { url: "https://hooks.acmesaas.com/incoming/revenueops", events: "invoice.paid, invoice.failed" },
                    { url: "https://crm.acmesaas.com/api/webhooks", events: "subscription.created, subscription.canceled" },
                  ].map((wh) => (
                    <div key={wh.url} className="flex items-center gap-3 p-3 rounded-md bg-surface-muted border border-border">
                      <code className="text-xs font-mono text-blue-400 flex-1 truncate">{wh.url}</code>
                      <span className="text-xs text-gray-500">{wh.events}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="mt-3">+ Add Webhook</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
