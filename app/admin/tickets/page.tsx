'use client';

import { useEffect, useState } from 'react';
import { PageHeader } from '@/components/admin/page-header';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Ticket as TicketIcon, ExternalLink } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { Ticket } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const data = await apiClient.getTickets('acme');
      setTickets(data);
    } catch (error) {
      console.error('Error loading tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewTicket = async (ticketId: string) => {
    try {
      const ticket = await apiClient.getTicket(ticketId);
      setSelectedTicket(ticket);
      setDialogOpen(true);
    } catch (error) {
      console.error('Error loading ticket details:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'P1':
        return 'bg-red-100 text-red-800';
      case 'P2':
        return 'bg-orange-100 text-orange-800';
      case 'P3':
        return 'bg-yellow-100 text-yellow-800';
      case 'P4':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div>
      <PageHeader
        title="Tickets"
        description="View and manage escalated tickets"
      />

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">
              Loading tickets...
            </div>
          ) : tickets.length === 0 ? (
            <div className="p-8 text-center">
              <TicketIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No tickets yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Escalated conversations will appear here
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket ID</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-medium">
                      {ticket.externalRef || ticket.id}
                    </TableCell>
                    <TableCell className="max-w-xs truncate">
                      {ticket.subject}
                    </TableCell>
                    <TableCell>{ticket.user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{ticket.caseType}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getSeverityColor(ticket.severity)}>
                        {ticket.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(ticket.status)}>
                        {ticket.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(ticket.createdAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleViewTicket(ticket.id)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Ticket Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>
              Ticket {selectedTicket?.externalRef || selectedTicket?.id}
            </DialogTitle>
            <DialogDescription>
              {selectedTicket?.subject}
            </DialogDescription>
          </DialogHeader>

          {selectedTicket && (
            <div className="space-y-4">
              {/* Ticket Metadata */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">User:</span>{' '}
                  <span className="font-medium">{selectedTicket.user.email}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Type:</span>{' '}
                  <Badge variant="outline">{selectedTicket.caseType}</Badge>
                </div>
                <div>
                  <span className="text-muted-foreground">Severity:</span>{' '}
                  <Badge className={getSeverityColor(selectedTicket.severity)}>
                    {selectedTicket.severity}
                  </Badge>
                </div>
                <div>
                  <span className="text-muted-foreground">Status:</span>{' '}
                  <Badge className={getStatusColor(selectedTicket.status)}>
                    {selectedTicket.status}
                  </Badge>
                </div>
                <div>
                  <span className="text-muted-foreground">Created:</span>{' '}
                  {formatDate(selectedTicket.createdAt)}
                </div>
                {selectedTicket.updatedAt && (
                  <div>
                    <span className="text-muted-foreground">Updated:</span>{' '}
                    {formatDate(selectedTicket.updatedAt)}
                  </div>
                )}
              </div>

              {/* Context */}
              {selectedTicket.context && (
                <div className="border rounded-lg p-4 bg-muted/50">
                  <div className="font-semibold mb-2">Context</div>
                  <div className="space-y-1 text-sm">
                    {selectedTicket.context.intent && (
                      <div>
                        <span className="text-muted-foreground">Intent:</span>{' '}
                        {selectedTicket.context.intent}
                      </div>
                    )}
                    {selectedTicket.context.confidence !== undefined && (
                      <div>
                        <span className="text-muted-foreground">Confidence:</span>{' '}
                        {Math.round(selectedTicket.context.confidence * 100)}%
                      </div>
                    )}
                    {selectedTicket.context.policyHits && selectedTicket.context.policyHits.length > 0 && (
                      <div>
                        <span className="text-muted-foreground">Policy Hits:</span>{' '}
                        {selectedTicket.context.policyHits.join(', ')}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Transcript */}
              {selectedTicket.transcript && selectedTicket.transcript.length > 0 && (
                <div>
                  <div className="font-semibold mb-2">Conversation Transcript</div>
                  <ScrollArea className="h-64 border rounded-lg p-4">
                    <div className="space-y-3">
                      {selectedTicket.transcript.map((message) => (
                        <div
                          key={message.id}
                          className={`${
                            message.role === 'user' ? 'text-right' : 'text-left'
                          }`}
                        >
                          <div
                            className={`inline-block max-w-[80%] rounded-lg p-3 text-sm ${
                              message.role === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-muted'
                            }`}
                          >
                            <div className="font-semibold text-xs mb-1 opacity-75">
                              {message.role === 'user' ? 'User' : 'Assistant'}
                            </div>
                            {message.content}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              )}

              {/* Actions */}
              {selectedTicket.externalRef && (
                <div className="flex justify-end">
                  <Button variant="outline" asChild>
                    <a
                      href={`https://zendesk.com/tickets/${selectedTicket.externalRef}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Zendesk
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}


