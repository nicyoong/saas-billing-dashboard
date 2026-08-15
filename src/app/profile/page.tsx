"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Input";
import { MOCK_CUSTOMERS } from "@/mock/data";
import { formatCurrency, formatDate } from "@/lib/types";
import {
  User,
  Mail,
  Calendar,
  FileText,
  CreditCard,
  LogOut,
  Edit,
  Bell,
  Shield,
  Activity,
  TrendingUp,
  Clock,
} from "lucide-react";

const mockActivity = [
  { id: 1, action: "Logged in", time: "2 hours ago", icon: Activity, color: "text-primary" },
  { id: 2, action: "Created invoice INV-2026-0008", time: "5 hours ago", icon: FileText, color: "text-blue-400" },
  { id: 3, action: "Updated subscription for Acme Corp", time: "1 day ago", icon: Edit, color: "text-amber-500" },
  { id: 4, action: "Recorded payment $1,299.00", time: "2 days ago", icon: CreditCard, color: "text-emerald-400" },
  { id: 5, action: "Generated MRR report", time: "3 days ago", icon: TrendingUp, color: "text-purple-400" },
];

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const user = MOCK_CUSTOMERS[0]; // Using first customer as mock user

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-2xl font-bold text-background">
          {user.name.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">{user.name}</h1>
          <p className="text-gray-400">{user.email}</p>
          <Badge variant="outline" className="mt-1 text-primary">
            Finance Admin
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Account Info */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Account Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input defaultValue={user.name} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input defaultValue={user.email} disabled={!isEditing} type="email" />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Input defaultValue="Finance Admin" disabled />
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Input defaultValue="Finance" disabled />
              </div>
              <div className="space-y-2">
                <Label>Country</Label>
                <Input defaultValue={user.country} disabled />
              </div>
              <div className="space-y-2">
                <Label>Last Login</Label>
                <Input defaultValue="Aug 16, 2026 at 9:42 AM" disabled />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
                <Edit className="h-4 w-4 mr-2" />
                {isEditing ? "Cancel" : "Edit Profile"}
              </Button>
              {isEditing && (
                <Button variant="primary" size="sm">
                  Save Changes
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Activity Stats */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Invoices Created", value: "47", icon: FileText },
                { label: "Payments Recorded", value: "123", icon: CreditCard },
                { label: "Reports Generated", value: "12", icon: TrendingUp },
                { label: "Team Members", value: "8", icon: User },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div className="flex items-center gap-2">
                    <stat.icon className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-400">{stat.label}</span>
                  </div>
                  <span className="font-mono font-medium text-foreground">{stat.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                <Bell className="h-4 w-4" />
                Notification Settings
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                <Shield className="h-4 w-4" />
                Security Settings
              </Button>
              <Button variant="destructive" size="sm" className="w-full justify-start gap-2">
                <LogOut className="h-4 w-4" />
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                <div className={`w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center ${activity.color}`}>
                  <activity.icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
