'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, X, Minimize2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { apiClient } from '@/lib/api-client';
import { Message, ChatRequest } from '@/types';
import { mockTenant } from '@/lib/mock-data';

interface ChatWidgetProps {
  tenantId?: string;
  userId?: string;
  userEmail?: string;
  userRole?: string;
  initialOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ChatWidget({
  tenantId = 'acme',
  userId = 'demo_user',
  userEmail = 'demo@acme.com',
  userRole = 'employee',
  initialOpen = false,
  onOpenChange,
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [isMinimized, setIsMinimized] = useState(false);

  // Update isOpen when initialOpen changes
  useEffect(() => {
    if (initialOpen) {
      setIsOpen(true);
      if (onOpenChange) {
        onOpenChange(true);
      }
    }
  }, [initialOpen, onOpenChange]);

  // Handle open state changes
  const handleSetIsOpen = (open: boolean) => {
    setIsOpen(open);
    if (onOpenChange) {
      onOpenChange(open);
    }
  };
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string>('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const tenant = mockTenant;
  const primaryColor = tenant.theme.primaryColor || '#2563eb';
  const botName = tenant.theme.botName || 'HR Assistant';
  const botAvatar = tenant.theme.botAvatar || '🤖';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: 'msg_' + Date.now(),
      conversationId: conversationId || 'temp',
      role: 'user',
      content: input,
      createdAt: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const request: ChatRequest = {
        tenantId,
        user: {
          id: userId,
          role: userRole,
          email: userEmail,
        },
        message: input,
        channel: 'web',
        conversationId: conversationId || undefined,
      };

      const response = await apiClient.sendMessage(request);
      
      if (!conversationId) {
        setConversationId(response.conversationId);
      }

      const assistantMessage: Message = {
        id: 'msg_' + (Date.now() + 1),
        conversationId: response.conversationId,
        role: 'assistant',
        content: response.reply,
        citations: response.citations,
        confidence: response.confidence,
        actions: response.actions,
        createdAt: new Date().toISOString(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: 'msg_error_' + Date.now(),
        conversationId: conversationId || 'temp',
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again or contact HR directly.',
        createdAt: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenTicket = async () => {
    try {
      const ticket = await apiClient.createTicket({
        tenantId,
        user: { id: userId, email: userEmail },
        subject: 'Chat escalation from ' + userEmail,
        caseType: 'general',
        severity: 'P3',
        transcript: messages,
      });

      const confirmMessage: Message = {
        id: 'msg_' + Date.now(),
        conversationId,
        role: 'assistant',
        content: `I've opened ticket **${ticket.id}** for you. An HR representative will reach out within 1 business day. You'll receive updates via email.`,
        createdAt: new Date().toISOString(),
      };
      setMessages(prev => [...prev, confirmMessage]);
    } catch (error) {
      console.error('Error creating ticket:', error);
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => handleSetIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
        style={{ backgroundColor: primaryColor }}
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card
      className={`fixed bottom-6 right-6 w-96 shadow-2xl transition-all ${
        isMinimized ? 'h-16' : 'h-[600px]'
      }`}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between p-4 rounded-t-lg"
        style={{ backgroundColor: primaryColor }}
      >
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8 bg-white">
            <AvatarFallback className="text-2xl">{botAvatar}</AvatarFallback>
          </Avatar>
          <div className="text-white">
            <div className="font-semibold">{botName}</div>
            <div className="text-xs opacity-90">Online • Typically replies instantly</div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-white hover:bg-white/20"
            onClick={() => setIsMinimized(!isMinimized)}
          >
            <Minimize2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-white hover:bg-white/20"
            onClick={() => handleSetIsOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <ScrollArea className="h-[calc(100%-8rem)] p-4" ref={scrollRef}>
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                <div className="text-4xl mb-4">{botAvatar}</div>
                <p className="text-sm">
                  Hi! I&apos;m {botName}. Ask me anything about HR policies, benefits, or time off.
                </p>
              </div>
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-4 flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-muted'
                  }`}
                >
                  <div
                    className="text-sm"
                    dangerouslySetInnerHTML={{
                      __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                    }}
                  />
                  
                  {message.citations && message.citations.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-gray-300">
                      <div className="text-xs opacity-75 mb-1">Sources:</div>
                      {message.citations.map((citation, idx) => (
                        <div key={idx} className="text-xs opacity-90">
                          📄 {citation.title} (updated {citation.lastUpdated})
                        </div>
                      ))}
                    </div>
                  )}

                  {message.confidence !== undefined && (
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {Math.round(message.confidence * 100)}% confident
                      </Badge>
                    </div>
                  )}

                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {message.actions.map((action, idx) => (
                        <Button
                          key={idx}
                          size="sm"
                          variant={action.suggested ? 'default' : 'outline'}
                          onClick={handleOpenTicket}
                          className="text-xs"
                        >
                          {action.label || 'Talk to HR'}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start mb-4">
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask a question..."
                disabled={isLoading}
                className="flex-1"
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                style={{ backgroundColor: primaryColor }}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}

