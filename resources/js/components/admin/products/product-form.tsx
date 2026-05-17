import { useForm } from '@inertiajs/react';
import { Loader2, Plus, Trash2, Check, ChevronsUpDown } from 'lucide-react';
import { FormEventHandler, useState, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { cn } from '@/lib/utils';
import admin from '@/routes/admin';

interface ProductFormProps {
    product?: any;
    types?: string[];
}

export function ProductForm({ product, types = [] }: ProductFormProps) {
    const isEditing = !!product;
    const [customType, setCustomType] = useState('');

    const { data, setData, post, processing, errors } = useForm({
        _method: isEditing ? 'PUT' : 'POST',
        name: product?.name || '',
        slug: product?.slug || '',
        short_description: product?.short_description || '',
        full_description: product?.full_description || '',
        type: product?.type || '',
        category: product?.category || '',
        is_active: product?.is_active ?? false,
        impact_metric_label: product?.impact_metric_label || '',
        impact_metric_value_per_unit: product?.impact_metric_value_per_unit || '',
        
        variants: product?.variants || [
            { label: 'Standard', sku: '', price: '', stock_quantity: 0, low_stock_threshold: 10 }
        ],
        images: product?.images || [],
        faqs: product?.faqs || [],
    });

    // Combine default types with any new types passed from the backend, the original product type, AND the currently selected type
    const availableTypes = Array.from(new Set([
        'no_pain_pal', 
        'infinity_pad', 
        ...types, 
        product?.type, 
        data.type
    ].filter(Boolean)));

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        const url = isEditing ? admin.products.update(product.id).url : admin.products.store().url;
        
        post(url, {
            forceFormData: true,
            onSuccess: () => {
                // Success feedback is handled by controller redirect
            },
        });
    };

    const addVariant = () => {
        setData('variants', [
            ...data.variants,
            { label: '', sku: '', price: '', stock_quantity: 0, low_stock_threshold: 10 }
        ]);
    };

    const removeVariant = (index: number) => {
        const newVariants = [...data.variants];
        newVariants.splice(index, 1);
        setData('variants', newVariants);
    };

    const updateVariant = (index: number, field: string, value: any) => {
        const newVariants = [...data.variants];
        newVariants[index] = { ...newVariants[index], [field]: value };
        setData('variants', newVariants);
    };

    const addImage = () => {
        setData('images', [...data.images, { url: '', file: null, alt_text: '', sort_order: data.images.length }]);
    };

    const removeImage = (index: number) => {
        const newImages = [...data.images];
        newImages.splice(index, 1);
        setData('images', newImages);
    };

    const updateImage = (index: number, field: string, value: any) => {
        const newImages = [...data.images];
        newImages[index] = { ...newImages[index], [field]: value };
        setData('images', newImages);
    };

    const addFaq = () => {
        setData('faqs', [...data.faqs, { question: '', answer: '', sort_order: data.faqs.length }]);
    };

    const removeFaq = (index: number) => {
        const newFaqs = [...data.faqs];
        newFaqs.splice(index, 1);
        setData('faqs', newFaqs);
    };

    const updateFaq = (index: number, field: string, value: any) => {
        const newFaqs = [...data.faqs];
        newFaqs[index] = { ...newFaqs[index], [field]: value };
        setData('faqs', newFaqs);
    };

    const handleFileChange = (index: number, file: File | null) => {
        if (file && file.size > 10 * 1024 * 1024) {
            alert(`File "${file.name}" is too large. Please upload an image smaller than 10MB.`);
            return;
        }

        const newImages = [...data.images];
        const previewUrl = file ? URL.createObjectURL(file) : '';
        newImages[index] = { ...newImages[index], file, preview: previewUrl };
        setData('images', newImages);
    };

    // Auto-generate slug from name if not editing
    useEffect(() => {
        if (!isEditing && data.name) {
            setData('slug', data.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''));
        }
    }, [data.name]);

    return (
        <form onSubmit={handleSubmit} className="space-y-8 pb-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Basic Information</CardTitle>
                            <CardDescription>Main details for the product</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Product Name</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="e.g., No Pain Pal"
                                        required
                                    />
                                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="slug">Slug</Label>
                                    <Input
                                        id="slug"
                                        value={data.slug}
                                        onChange={(e) => setData('slug', e.target.value)}
                                        placeholder="no-pain-pal"
                                        required
                                    />
                                    {errors.slug && <p className="text-sm text-destructive">{errors.slug}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="short_description">Short Description</Label>
                                <Input
                                    id="short_description"
                                    value={data.short_description}
                                    onChange={(e) => setData('short_description', e.target.value)}
                                    placeholder="Brief summary of the product"
                                    required
                                />
                                {errors.short_description && <p className="text-sm text-destructive">{errors.short_description}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="full_description">Full Description</Label>
                                <Textarea
                                    id="full_description"
                                    value={data.full_description}
                                    onChange={(e) => setData('full_description', e.target.value)}
                                    placeholder="Detailed product information"
                                    className="min-h-[150px]"
                                    required
                                />
                                {errors.full_description && <p className="text-sm text-destructive">{errors.full_description}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Variants</CardTitle>
                                <CardDescription>Manage different versions and pricing</CardDescription>
                            </div>
                            <Button type="button" variant="outline" size="sm" onClick={addVariant}>
                                <Plus className="mr-2 h-4 w-4" />
                                Add Variant
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {data.variants.map((variant: any, index: number) => (
                                <div key={index} className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-medium text-sm">Variant #{index + 1}</h4>
                                        {data.variants.length > 1 && (
                                            <Button type="button" variant="ghost" size="icon" onClick={() => removeVariant(index)} className="text-destructive h-8 w-8">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Label</Label>
                                            <Input
                                                value={variant.label}
                                                onChange={(e) => updateVariant(index, 'label', e.target.value)}
                                                placeholder="e.g., Starter Kit"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>SKU</Label>
                                            <Input
                                                value={variant.sku}
                                                onChange={(e) => updateVariant(index, 'sku', e.target.value)}
                                                placeholder="SKU-001"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="space-y-2">
                                            <Label>Price (₦)</Label>
                                            <Input
                                                type="number"
                                                step="0.01"
                                                value={variant.price}
                                                onChange={(e) => updateVariant(index, 'price', e.target.value)}
                                                placeholder="0.00"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Stock Qty</Label>
                                            <Input
                                                type="number"
                                                value={variant.stock_quantity}
                                                onChange={(e) => updateVariant(index, 'stock_quantity', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Low Stock Threshold</Label>
                                            <Input
                                                type="number"
                                                value={variant.low_stock_threshold}
                                                onChange={(e) => updateVariant(index, 'low_stock_threshold', e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    {index < data.variants.length - 1 && <Separator className="mt-4" />}
                                </div>
                            ))}
                            {errors.variants && <p className="text-sm text-destructive">{errors.variants}</p>}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>FAQs</CardTitle>
                                <CardDescription>Frequently asked questions for this product</CardDescription>
                            </div>
                            <Button type="button" variant="outline" size="sm" onClick={addFaq}>
                                <Plus className="mr-2 h-4 w-4" />
                                Add FAQ
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {data.faqs.map((faq: any, index: number) => (
                                <div key={index} className="space-y-2 rounded-lg border p-4">
                                    <div className="flex items-center justify-between">
                                        <Label>Question</Label>
                                        <Button type="button" variant="ghost" size="icon" onClick={() => removeFaq(index)} className="text-destructive h-8 w-8">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <Input
                                        value={faq.question}
                                        onChange={(e) => updateFaq(index, 'question', e.target.value)}
                                        required
                                    />
                                    <Label>Answer</Label>
                                    <Textarea
                                        value={faq.answer}
                                        onChange={(e) => updateFaq(index, 'answer', e.target.value)}
                                        required
                                    />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Status & Type</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="is_active">Active</Label>
                                <Switch
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(checked) => setData('is_active', checked)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="type">Product Type</Label>
                                <div className="flex flex-col gap-2">
                                    <Select value={data.type} onValueChange={(value) => setData('type', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {availableTypes.map((type) => (
                                                <SelectItem key={type} value={type}>
                                                    {type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <div className="flex gap-2 mt-1">
                                        <Input 
                                            placeholder="Add new type..." 
                                            value={customType} 
                                            onChange={(e) => setCustomType(e.target.value)}
                                            className="h-9"
                                        />
                                        <Button 
                                            type="button" 
                                            variant="secondary" 
                                            className="px-3"
                                            onClick={() => {
                                                if (customType.trim()) {
                                                    const formatted = customType.trim().toLowerCase().replace(/ /g, '_');
                                                    setData('type', formatted);
                                                    setCustomType('');
                                                }
                                            }}
                                        >
                                            Set
                                        </Button>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">
                                        Tip: Type a name and click "Set" to create a new category.
                                    </p>
                                </div>
                                {errors.type && <p className="text-sm text-destructive">{errors.type}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Input
                                    id="category"
                                    value={data.category}
                                    onChange={(e) => setData('category', e.target.value)}
                                    placeholder="e.g., Medical Device"
                                />
                                {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Impact Metrics</CardTitle>
                            <CardDescription>Metrics shown on the homepage</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="impact_metric_label">Label</Label>
                                <Input
                                    id="impact_metric_label"
                                    value={data.impact_metric_label}
                                    onChange={(e) => setData('impact_metric_label', e.target.value)}
                                    placeholder="e.g., Plastic Diverted (kg)"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="impact_metric_value">Value per Unit</Label>
                                <Input
                                    id="impact_metric_value"
                                    type="number"
                                    value={data.impact_metric_value_per_unit}
                                    onChange={(e) => setData('impact_metric_value_per_unit', e.target.value)}
                                    placeholder="0"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Images</CardTitle>
                            <Button type="button" variant="outline" size="sm" onClick={addImage}>
                                <Plus className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {data.images.map((image: any, index: number) => (
                                <div key={index} className="space-y-4 rounded-lg border p-4">
                                    <div className="flex items-center justify-between">
                                        <h4 className="font-medium text-sm">Image #{index + 1}</h4>
                                        <Button type="button" variant="ghost" size="icon" onClick={() => removeImage(index)} className="text-destructive h-8 w-8">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    
                                    <div className="flex gap-4">
                                        {(image.preview || image.url) && (
                                            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border">
                                                <img 
                                                    src={image.preview || image.url} 
                                                    alt="Preview" 
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        )}
                                        <div className="flex-1 space-y-4">
                                            <div className="space-y-2">
                                                <Label>Upload Image</Label>
                                                <Input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => handleFileChange(index, e.target.files?.[0] || null)}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Alt Text</Label>
                                                <Input
                                                    value={image.alt_text}
                                                    onChange={(e) => updateImage(index, 'alt_text', e.target.value)}
                                                    placeholder="Product description for accessibility"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {data.images.length === 0 && (
                                <p className="text-sm text-center text-muted-foreground py-4">No images added.</p>
                            )}
                            {errors.images && <p className="text-sm text-destructive">{errors.images}</p>}
                        </CardContent>
                    </Card>

                    <Button type="submit" className="w-full" disabled={processing}>
                        {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isEditing ? 'Update Product' : 'Create Product'}
                    </Button>
                </div>
            </div>
        </form>
    );
}
