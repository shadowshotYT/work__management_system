'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { ComplaintFilters as Filters } from '@/types/complaint';
import { Search, Filter, X } from 'lucide-react';

interface ComplaintFiltersProps {
    filters: Filters;
    onFiltersChange: (filters: Filters) => void;
    onClear: () => void;
}

const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'rejected', label: 'Rejected' },
];

const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' },
];

const categoryOptions = [
    { value: 'Technical', label: 'Technical' },
    { value: 'Billing', label: 'Billing' },
    { value: 'Service', label: 'Service' },
    { value: 'Product', label: 'Product' },
    { value: 'Other', label: 'Other' },
];

export function ComplaintFilters({ filters, onFiltersChange, onClear }: ComplaintFiltersProps) {
    const hasActiveFilters = Object.values(filters).some(value => value !== undefined);

    return (
        <div className="bg-white p-6 rounded-lg border space-y-4">
            <div className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Filters</h3>
                {hasActiveFilters && (
                    <Button variant="outline" size="sm" onClick={onClear}>
                        <X className="w-4 h-4 mr-1" />
                        Clear
                    </Button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="search">Search</Label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                            id="search"
                            placeholder="Search complaints..."
                            className="pl-10"
                            onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                        value={filters.status || ''}
                        onValueChange={(value) => onFiltersChange({ ...filters, status: value || undefined })}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="All statuses" />
                        </SelectTrigger>
                        <SelectContent>
                            {statusOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select
                        value={filters.priority || ''}
                        onValueChange={(value) => onFiltersChange({ ...filters, priority: value || undefined })}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="All priorities" />
                        </SelectTrigger>
                        <SelectContent>
                            {priorityOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                        value={filters.category || ''}
                        onValueChange={(value) => onFiltersChange({ ...filters, category: value || undefined })}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="All categories" />
                        </SelectTrigger>
                        <SelectContent>
                            {categoryOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    );
}