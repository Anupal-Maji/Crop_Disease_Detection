
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { StatsCard } from '@/components/StatsCard';
import { Activity, TrendingUp, AlertTriangle, CheckCircle, Plus, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function PlantHealthMonitor() {
  const [healthRecords, setHealthRecords] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    plant_name: '',
    location: '',
    health_status: 'Healthy',
    notes: '',
  });

  useEffect(() => {
    fetchHealthRecords();
    fetchSummary();
  }, []);

  const fetchHealthRecords = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/health`);
      setHealthRecords(response.data);
    } catch (err) {
      console.error('Error fetching health records:', err);
      toast.error('Failed to load health records');
    } finally {
      setLoading(false);
    }
  };

  const fetchSummary = async () => {
    try {
      const response = await axios.get(`${API}/health/summary`);
      setSummary(response.data);
    } catch (err) {
      console.error('Error fetching summary:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.plant_name || !formData.location) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      await axios.post(`${API}/health`, formData);
      toast.success('Health record added successfully');
      setDialogOpen(false);
      setFormData({
        plant_name: '',
        location: '',
        health_status: 'Healthy',
        notes: '',
      });
      fetchHealthRecords();
      fetchSummary();
    } catch (err) {
      console.error('Error adding health record:', err);
      toast.error('Failed to add health record');
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'healthy':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'diseased':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading health data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-white border-b border-border/60 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-foreground font-serif">
                Plant Health Monitor
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Track and monitor the health status of your plants over time.
                Record observations and identify trends.
              </p>
            </div>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="add-record-btn" className="rounded-xl">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Record
                </Button>
              </DialogTrigger>
              <DialogContent data-testid="add-record-dialog" className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Health Record</DialogTitle>
                  <DialogDescription>
                    Record a new plant health observation
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="plant_name">Plant Name *</Label>
                    <Input
                      id="plant_name"
                      data-testid="input-plant-name"
                      value={formData.plant_name}
                      onChange={(e) =>
                        setFormData({ ...formData, plant_name: e.target.value })
                      }
                      placeholder="e.g., Tomato, Apple"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      data-testid="input-location"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      placeholder="e.g., Garden Bed 1, Greenhouse A"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="health_status">Health Status *</Label>
                    <Select
                      value={formData.health_status}
                      onValueChange={(value) =>
                        setFormData({ ...formData, health_status: value })
                      }
                    >
                      <SelectTrigger data-testid="select-health-status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Healthy">Healthy</SelectItem>
                        <SelectItem value="Diseased">Diseased</SelectItem>
                        <SelectItem value="Critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      data-testid="input-notes"
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      placeholder="Additional observations..."
                      rows={3}
                    />
                  </div>
                  <Button data-testid="submit-record-btn" type="submit" className="w-full rounded-xl">
                    Add Record
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Summary Stats */}
      {summary && summary.total_records > 0 && (
        <section className="py-8 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                icon={Activity}
                label="Total Records"
                value={summary.total_records}
                color="primary"
              />
              <StatsCard
                icon={CheckCircle}
                label="Healthy Plants"
                value={summary.healthy}
                description={`${summary.health_percentage}% of total`}
                color="green"
              />
              <StatsCard
                icon={AlertTriangle}
                label="Diseased Plants"
                value={summary.diseased}
                color="accent"
              />
              <StatsCard
                icon={TrendingUp}
                label="Critical Cases"
                value={summary.critical}
                color="blue"
              />
            </div>
          </div>
        </section>
      )}

      {/* Records */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground font-serif mb-6">
            Health Records
          </h2>

          {healthRecords.length === 0 ? (
            <Card className="p-12 text-center border-2 border-dashed border-border/60">
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                <Activity className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">No Records Yet</h3>
              <p className="text-muted-foreground mb-6">
                Start tracking plant health by adding your first record
              </p>
              <Button
                data-testid="add-first-record-btn"
                onClick={() => setDialogOpen(true)}
                className="rounded-xl"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add First Record
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {healthRecords.map((record) => (
                <Card
                  key={record.id}
                  data-testid={`health-record-${record.id}`}
                  className="p-6 border border-border/60 hover:shadow-md transition-shadow duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-foreground font-serif">
                          {record.plant_name}
                        </h3>
                        <Badge className={getStatusColor(record.health_status)}>
                          {record.health_status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        <strong>Location:</strong> {record.location}
                      </p>
                      {record.notes && (
                        <p className="text-sm text-muted-foreground">
                          <strong>Notes:</strong> {record.notes}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        Recorded: {formatDate(record.recorded_at)}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );