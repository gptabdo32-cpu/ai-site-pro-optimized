import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Settings as SettingsIcon,
  Bell,
  Lock,
  Palette,
  Save,
  Check,
} from "lucide-react";

interface SettingsTab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export default function Settings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    bio: "AI enthusiast and web designer",
    theme: "dark",
    notifications: true,
    emailNotifications: true,
  });

  const tabs: SettingsTab[] = [
    { id: "profile", label: "Profile", icon: <SettingsIcon className="w-5 h-5" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-5 h-5" /> },
    { id: "security", label: "Security", icon: <Lock className="w-5 h-5" /> },
    { id: "appearance", label: "Appearance", icon: <Palette className="w-5 h-5" /> },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background pt-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2">
            <span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
              Settings
            </span>
          </h1>
          <p className="text-muted-foreground">
            Manage your account preferences and customize your experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Tabs Sidebar */}
          <div className="lg:col-span-1">
            <div className="tech-card p-4 space-y-2 sticky top-24">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? "bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan"
                      : "hover:bg-tech-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.icon}
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="tech-card p-8 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
                </div>

                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {user?.name?.charAt(0) || "U"}
                    </span>
                  </div>
                  <Button className="btn-neon-cyan px-4 py-2">
                    Change Avatar
                  </Button>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Full Name
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="bg-tech-card border-tech-border/50"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Email
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-tech-card border-tech-border/50"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Bio
                    </label>
                    <Textarea
                      value={formData.bio}
                      onChange={(e) =>
                        setFormData({ ...formData, bio: e.target.value })
                      }
                      className="bg-tech-card border-tech-border/50 resize-none h-24"
                    />
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex items-center gap-4 pt-4">
                  <Button
                    className="btn-neon-cyan px-6 py-2 flex items-center gap-2"
                    onClick={handleSave}
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                  {saved && (
                    <div className="flex items-center gap-2 text-neon-green">
                      <Check className="w-4 h-4" />
                      <span className="text-sm">Saved successfully</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="tech-card p-8 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Notification Settings</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-tech-border/50">
                    <div>
                      <p className="font-medium">Push Notifications</p>
                      <p className="text-sm text-muted-foreground">
                        Receive notifications about your projects
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={formData.notifications}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          notifications: e.target.checked,
                        })
                      }
                      className="w-5 h-5 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg border border-tech-border/50">
                    <div>
                      <p className="font-medium">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">
                        Get email updates about your account
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={formData.emailNotifications}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          emailNotifications: e.target.checked,
                        })
                      }
                      className="w-5 h-5 cursor-pointer"
                    />
                  </div>
                </div>

                <Button
                  className="btn-neon-cyan px-6 py-2 flex items-center gap-2"
                  onClick={handleSave}
                >
                  <Save className="w-4 h-4" />
                  Save Preferences
                </Button>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="tech-card p-8 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-lg border border-tech-border/50">
                    <p className="font-medium mb-2">Change Password</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Update your password regularly to keep your account secure
                    </p>
                    <Button className="btn-neon-cyan px-4 py-2">
                      Change Password
                    </Button>
                  </div>

                  <div className="p-4 rounded-lg border border-tech-border/50">
                    <p className="font-medium mb-2">Two-Factor Authentication</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Add an extra layer of security to your account
                    </p>
                    <Button variant="outline" className="border-neon-purple text-neon-purple">
                      Enable 2FA
                    </Button>
                  </div>

                  <div className="p-4 rounded-lg border border-neon-pink/20 bg-neon-pink/5">
                    <p className="font-medium text-neon-pink mb-2">
                      Delete Account
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Permanently delete your account and all associated data
                    </p>
                    <Button variant="outline" className="border-neon-pink text-neon-pink">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === "appearance" && (
              <div className="tech-card p-8 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Appearance Settings</h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-4 block">
                      Theme
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      {["light", "dark", "auto"].map((theme) => (
                        <button
                          key={theme}
                          onClick={() =>
                            setFormData({ ...formData, theme })
                          }
                          className={`p-4 rounded-lg border-2 transition-all capitalize ${
                            formData.theme === theme
                              ? "border-neon-cyan bg-neon-cyan/10"
                              : "border-tech-border hover:border-neon-cyan/50"
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-4 block">
                      Accent Color
                    </label>
                    <div className="flex gap-3">
                      {[
                        "neon-cyan",
                        "neon-purple",
                        "neon-pink",
                        "neon-green",
                      ].map((color) => (
                        <button
                          key={color}
                          className={`w-10 h-10 rounded-lg border-2 border-transparent hover:border-foreground transition-all bg-${color}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  className="btn-neon-cyan px-6 py-2 flex items-center gap-2"
                  onClick={handleSave}
                >
                  <Save className="w-4 h-4" />
                  Save Appearance
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
