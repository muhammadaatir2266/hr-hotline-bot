'use client';

import { useEffect, useState } from 'react';
import { PageHeader } from '@/components/admin/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, MessageSquare, Ticket, TrendingUp } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { Document, FAQ, Ticket as TicketType } from '@/types';

export default function AdminDashboard() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [faqs, setFAQs] = useState<FAQ[]>([]);
  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [docs, faqData, ticketData] = await Promise.all([
          apiClient.getDocuments('acme'),
          apiClient.getFAQs('acme'),
          apiClient.getTickets('acme'),
        ]);
        setDocuments(docs);
        setFAQs(faqData);
        setTickets(ticketData);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const stats = [
    {
      title: 'Total Documents',
      value: documents.length,
      icon: FileText,
      description: `${documents.filter(d => d.status === 'live').length} live`,
      trend: '+2 this week',
    },
    {
      title: 'FAQs',
      value: faqs.length,
      icon: MessageSquare,
      description: 'Active questions',
      trend: '+5 this month',
    },
    {
      title: 'Open Tickets',
      value: tickets.filter(t => t.status === 'open' || t.status === 'in_progress').length,
      icon: Ticket,
      description: `${tickets.length} total`,
      trend: '-3 from last week',
    },
    {
      title: 'Resolution Rate',
      value: '87%',
      icon: TrendingUp,
      description: 'Last 30 days',
      trend: '+5% improvement',
    },
  ];

  if (loading) {
    return (
      <div>
        <PageHeader
          title="Dashboard"
          description="Overview of your HR Hotline Bot"
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardHeader className="animate-pulse">
                <div className="h-4 bg-muted rounded w-24" />
              </CardHeader>
              <CardContent className="animate-pulse">
                <div className="h-8 bg-muted rounded w-16 mb-2" />
                <div className="h-3 bg-muted rounded w-32" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of your HR Hotline Bot"
      />

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
              <p className="text-xs text-green-600 mt-1">{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {documents.slice(0, 5).map((doc) => (
                <div key={doc.id} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">{doc.title}</div>
                    <div className="text-xs text-muted-foreground">
                      Updated {doc.lastUpdated}
                    </div>
                  </div>
                  <div className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">
                    {doc.status}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tickets.slice(0, 5).map((ticket) => (
                <div key={ticket.id} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">{ticket.id}</div>
                    <div className="text-xs text-muted-foreground">
                      {ticket.subject}
                    </div>
                  </div>
                  <div
                    className={`text-xs px-2 py-1 rounded ${
                      ticket.status === 'open'
                        ? 'bg-yellow-100 text-yellow-800'
                        : ticket.status === 'in_progress'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {ticket.status}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


