'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Complaint } from '@/types/complaint';
import { formatDate, getStatusColor, getPriorityColor } from '@/lib/utils';
import { Edit, Trash2, Clock, User } from 'lucide-react';

interface ComplaintCardProps {
    complaint: Complaint;
    onEdit?: (complaint: Complaint) => void;
    onDelete?: (id: string) => void;
}

export function ComplaintCard({ complaint, onEdit, onDelete }: ComplaintCardProps) {
    return (
        <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-semibold">{complaint.title}</CardTitle>
                    <div className="flex gap-2">
                        <Badge className={getStatusColor(complaint.status)}>
                            {complaint.status.replace('-', ' ')}
                        </Badge>
                        <Badge className={getPriorityColor(complaint.priority)}>
                            {complaint.priority}
                        </Badge>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <User className="w-4 h-4" />
              {complaint.customerName}
          </span>
                    <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
                        {formatDate(complaint.createdAt)}
          </span>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-gray-700 mb-4 line-clamp-3">{complaint.description}</p>

                <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-600">
                        <span className="font-medium">Category:</span> {complaint.category}
                        {complaint.assignedTo && (
                            <span className="ml-4">
                <span className="font-medium">Assigned to:</span> {complaint.assignedTo}
              </span>
                        )}
                    </div>

                    <div className="flex gap-2">
                        {onEdit && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onEdit(complaint)}
                            >
                                <Edit className="w-4 h-4" />
                            </Button>
                        )}
                        {onDelete && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => onDelete(complaint.id)}
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}