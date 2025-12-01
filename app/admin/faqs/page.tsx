'use client';

import { useEffect, useState } from 'react';
import { PageHeader } from '@/components/admin/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, MessageSquare } from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { FAQ } from '@/types';

export default function FAQsPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    question: '',
    answerMd: '',
    tags: '',
    synonyms: '',
  });

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    try {
      const data = await apiClient.getFAQs('acme');
      setFaqs(data);
    } catch (error) {
      console.error('Error loading FAQs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (faq?: FAQ) => {
    if (faq) {
      setEditingFaq(faq);
      setFormData({
        question: faq.question,
        answerMd: faq.answerMd,
        tags: faq.tags.join(', '),
        synonyms: faq.synonyms?.join(', ') || '',
      });
    } else {
      setEditingFaq(null);
      setFormData({
        question: '',
        answerMd: '',
        tags: '',
        synonyms: '',
      });
    }
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const faqData = {
        tenantId: 'acme',
        question: formData.question,
        answerMd: formData.answerMd,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        synonyms: formData.synonyms.split(',').map(s => s.trim()).filter(Boolean),
      };

      if (editingFaq) {
        const updated = await apiClient.updateFAQ(editingFaq.id, faqData);
        setFaqs(faqs.map(f => f.id === updated.id ? updated : f));
      } else {
        const newFaq = await apiClient.createFAQ(faqData);
        setFaqs([newFaq, ...faqs]);
      }

      setDialogOpen(false);
      setFormData({ question: '', answerMd: '', tags: '', synonyms: '' });
    } catch (error) {
      console.error('Error saving FAQ:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this FAQ?')) return;

    try {
      await apiClient.deleteFAQ(id);
      setFaqs(faqs.filter(f => f.id !== id));
    } catch (error) {
      console.error('Error deleting FAQ:', error);
    }
  };

  return (
    <div>
      <PageHeader
        title="FAQs"
        description="Manage frequently asked questions"
        action={
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleOpenDialog()}>
                <Plus className="mr-2 h-4 w-4" />
                Add FAQ
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</DialogTitle>
                <DialogDescription>
                  Create a frequently asked question with a detailed answer.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="question">Question</Label>
                  <Input
                    id="question"
                    value={formData.question}
                    onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                    placeholder="How many PTO days do I get?"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="answer">Answer (Markdown supported)</Label>
                  <Textarea
                    id="answer"
                    value={formData.answerMd}
                    onChange={(e) => setFormData({ ...formData, answerMd: e.target.value })}
                    placeholder="Full-time employees accrue **15 days** per year..."
                    rows={6}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tags">Tags (comma-separated)</Label>
                  <Input
                    id="tags"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="pto, time-off, vacation"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="synonyms">Synonyms (comma-separated)</Label>
                  <Input
                    id="synonyms"
                    value={formData.synonyms}
                    onChange={(e) => setFormData({ ...formData, synonyms: e.target.value })}
                    placeholder="vacation days, paid time off, annual leave"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave} disabled={!formData.question || !formData.answerMd || saving}>
                  {saving ? 'Saving...' : 'Save'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      {loading ? (
        <div className="text-center py-8 text-muted-foreground">
          Loading FAQs...
        </div>
      ) : faqs.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No FAQs yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Add your first FAQ to help employees find quick answers
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {faqs.map((faq) => (
            <Card key={faq.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{faq.question}</CardTitle>
                    <div
                      className="text-sm text-muted-foreground"
                      dangerouslySetInnerHTML={{
                        __html: faq.answerMd.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                      }}
                    />
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleOpenDialog(faq)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(faq.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {faq.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                {faq.synonyms && faq.synonyms.length > 0 && (
                  <div className="mt-2 text-xs text-muted-foreground">
                    Also matches: {faq.synonyms.join(', ')}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}


