import React from "react";
import { ArrowLeft, Moon, Sun, Sparkles, Bell, Globe } from "lucide-react";
import SkiperButton from "./SkiperButton";
import LiquidThemeToggle from "./LiquidThemeToggle";

export default function SettingsView({
  theme,
  onToggleTheme,
  notificationsEnabled,
  onToggleNotifications,
  onBackToShop,
}) {
  return (
    <section className="settings-shell" aria-label="Application settings">
      <div className="settings-card skiper-card-surface">
        <div className="settings-header">
          <div>
            <span className="settings-eyebrow">Preferences</span>
            <h1 className="settings-title">Application Settings</h1>
            <p className="settings-sub">
              Customize your crimsonMart appearance and shopping experience.
            </p>
          </div>
          <SkiperButton variant="secondary" size="sm" onClick={onBackToShop}>
            <ArrowLeft size={15} />
            <span>Back to Shop</span>
          </SkiperButton>
        </div>

        <div className="settings-list">
          <div className="settings-row">
            <div className="settings-row-info">
              <span className="settings-row-icon">
                {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
              </span>
              <div>
                <h3>Appearance</h3>
                <p>
                  Currently using {theme === "dark" ? "Dark Mode" : "Light Mode"}
                </p>
              </div>
            </div>
            <LiquidThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>

          <div className="settings-row">
            <div className="settings-row-info">
              <span className="settings-row-icon">
                <Bell size={18} />
              </span>
              <div>
                <h3>Dynamic Island Alerts</h3>
                <p>Show animated pill confirmations when adding items to cart</p>
              </div>
            </div>
            <SkiperButton
              variant={notificationsEnabled ? "primary" : "secondary"}
              size="sm"
              onClick={onToggleNotifications}
            >
              {notificationsEnabled ? "Enabled" : "Muted"}
            </SkiperButton>
          </div>

          <div className="settings-row">
            <div className="settings-row-info">
              <span className="settings-row-icon">
                <Globe size={18} />
              </span>
              <div>
                <h3>Currency &amp; Region</h3>
                <p>Indian Rupee (INR ₹) • India</p>
              </div>
            </div>
            <span className="settings-chip">INR ₹</span>
          </div>

          <div className="settings-row">
            <div className="settings-row-info">
              <span className="settings-row-icon">
                <Sparkles size={18} />
              </span>
              <div>
                <h3>3D Showcase &amp; Typewriter</h3>
                <p>Animated 3D product fly-out and live description typing</p>
              </div>
            </div>
            <span className="settings-chip">Active</span>
          </div>
        </div>
      </div>
    </section>
  );
}
