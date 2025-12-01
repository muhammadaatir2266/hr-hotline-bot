'use client';

import { useState } from 'react';
import { ChatWidget } from '@/components/chat/chat-widget';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Bot, Shield, Zap, Clock } from 'lucide-react';

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold">HR Hotline Bot</span>
          </div>
          <Link href="/login">
            <Button variant="outline">Login / Sign Up</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6">
          Your AI-Powered HR Assistant
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Get instant answers to HR questions, access policy information, and escalate
          complex issues to human experts—all through a simple chat interface.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" className="text-lg px-8" onClick={() => setChatOpen(true)}>
            Try Demo Chat
          </Button>
          <Link href="/login">
            <Button size="lg" variant="outline" className="text-lg px-8">
              Login / Sign Up
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
              <Zap className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Instant Answers</h3>
            <p className="text-muted-foreground">
              Get immediate responses to common HR questions from your knowledge base
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 text-purple-600 mb-4">
              <Shield className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Escalation</h3>
            <p className="text-muted-foreground">
              Sensitive topics are automatically escalated to human HR professionals
            </p>
          </div>

          <div className="text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
              <Clock className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2">24/7 Availability</h3>
            <p className="text-muted-foreground">
              Always available to help employees, even outside business hours
            </p>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-4 text-center">See It In Action</h2>
          <p className="text-center text-muted-foreground mb-8">
            Click the chat button in the bottom right to try the HR assistant
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-3">Try asking:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• &quot;How many PTO days do I get?&quot;</li>
                <li>• &quot;When is the next company holiday?&quot;</li>
                <li>• &quot;How do I update my benefits?&quot;</li>
                <li>• &quot;What&apos;s the payroll schedule?&quot;</li>
              </ul>
            </div>

            <div className="border rounded-lg p-6">
              <h3 className="font-semibold mb-3">Features:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• ✅ Policy citations with sources</li>
                <li>• ✅ Confidence scoring</li>
                <li>• ✅ Ticket escalation</li>
                <li>• ✅ Conversation history</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>© 2025 HR Hotline Bot MVP - Built with Next.js, TypeScript, and AI</p>
        </div>
      </footer>

      {/* Chat Widget */}
      <ChatWidget initialOpen={chatOpen} onOpenChange={setChatOpen} />
    </div>
  );
}
