"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

interface WaitlistModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WaitlistModal({ open, onOpenChange }: WaitlistModalProps) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Create email body
    const emailBody = `
New Waitlist Registration from aplil Website

Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company}
Role: ${formData.role}

User has requested early access to aplil platform.
    `.trim();

    // Use mailto link
    const mailtoLink = `mailto:info@aplil.com?subject=Waitlist Registration - ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(emailBody)}`;

    // Simulate sending (open mailto)
    setTimeout(() => {
      window.location.href = mailtoLink;
      setLoading(false);
      setSubmitted(true);
      
      // Reset after 2 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          company: "",
          role: "",
        });
        onOpenChange(false);
      }, 2000);
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-display">
            Join the Waitlist
          </DialogTitle>
          <DialogDescription className="text-sm">
            Get early access when we launch.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-green-500/10 text-green-600 flex items-center justify-center mx-auto mb-3">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-lg font-display mb-1">You're on the list!</h3>
            <p className="text-sm text-muted-foreground">
              We'll notify you when we launch.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 mt-2">
            <div className="space-y-1.5">
              <Label htmlFor="waitlist-name" className="text-sm">Full Name *</Label>
              <Input
                id="waitlist-name"
                name="name"
                placeholder="John Doe"
                required
                value={formData.name}
                onChange={handleChange}
                className="h-9"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="waitlist-email" className="text-sm">Email *</Label>
              <Input
                id="waitlist-email"
                name="email"
                type="email"
                placeholder="john@company.com"
                required
                value={formData.email}
                onChange={handleChange}
                className="h-9"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="waitlist-company" className="text-sm">Company</Label>
                <Input
                  id="waitlist-company"
                  name="company"
                  placeholder="Acme Inc"
                  value={formData.company}
                  onChange={handleChange}
                  className="h-9"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="waitlist-role" className="text-sm">Role</Label>
                <Input
                  id="waitlist-role"
                  name="role"
                  placeholder="Developer"
                  value={formData.role}
                  onChange={handleChange}
                  className="h-9"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-3">
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 h-9 bg-foreground text-background hover:bg-foreground/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
                    Joining...
                  </>
                ) : (
                  "Join Waitlist"
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={loading}
                className="h-9"
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
