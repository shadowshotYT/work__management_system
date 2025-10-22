'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useCreateComplaint } from '@/hooks/use-complaints';
import { CreateComplaintData } from '@/types/complaint';

interface ComplaintFormProps {
    onSuccess?: () => void;
}

const categories = ['Technical', 'Billing', 'Service', 'Product', 'Other'];

export function ComplaintForm({ onSuccess }: ComplaintFormProps) {
    const [category, setCategory] = useState('');
    const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateComplaintData>();
    const createComplaint = useCreateComplaint();

    const onSubmit = (data: CreateComplaintData) => {
        createComplaint.mutate(
            { ...data, category },
            {
                onSuccess: () => {
                    reset();
                    setCategory('');
                    onSuccess?.();
                },
            }
        );
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="customerName">Full Name *</Label>
                    <Input
                        id="customerName"
                        {...register('customerName', { required: 'Name is required' })}
                        placeholder="Enter your full name"
                    />
                    {errors.customerName && (
                        <p className="text-sm text-red-600">{errors.customerName.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="customerEmail">Email *</Label>
                    <Input
                        id="customerEmail"
                        type="email"
                        {...register('customerEmail', {
                            required: 'Email is required',
                            pattern: {
                                value: /^\S+@\S+$/i,
                                message: 'Invalid email address',
                            },
                        })}
                        placeholder="Enter your email"
                    />
                    {errors.customerEmail && (
                        <p className="text-sm text-red-600">{errors.customerEmail.message}</p>
                    )}
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="customerPhone">Phone Number</Label>
                <Input
                    id="customerPhone"
                    type="tel"
                    {...register('customerPhone')}
                    placeholder="Enter your phone number"
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="title">Complaint Title *</Label>
                <Input
                    id="title"
                    {...register('title', { required: 'Title is required' })}
                    placeholder="Brief description of your complaint"
                />
                {errors.title && (
                    <p className="text-sm text-red-600">{errors.title.message}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                    id="description"
                    {...register('description', { required: 'Description is required' })}
                    placeholder="Please provide detailed information about your complaint..."
                    rows={5}
                />
                {errors.description && (
                    <p className="text-sm text-red-600">{errors.description.message}</p>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                            {categories.map((cat) => (
                                <SelectItem key={cat} value={cat}>
                                    {cat}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {!category && (
                        <p className="text-sm text-red-600">Category is required</p>
                    )}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="priority">Priority *</Label>
                    <Select {...register('priority', { required: true })}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="critical">Critical</SelectItem>
                        </SelectContent>
                    </Select>
                    {errors.priority && (
                        <p className="text-sm text-red-600">Priority is required</p>
                    )}
                </div>
            </div>

            <Button
                type="submit"
                disabled={createComplaint.isPending || !category}
                className="w-full"
            >
                {createComplaint.isPending ? 'Submitting...' : 'Submit Complaint'}
            </Button>
        </form>
    );
}