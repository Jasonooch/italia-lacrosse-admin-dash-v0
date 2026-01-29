"use client"

import React from "react"

import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbLink } from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { GripVertical, Trash2, Settings, Eye, Save, Type, AlignLeft, CheckSquare, Circle, ChevronDown, X, ArrowLeft } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"

type FieldType = "text" | "textarea" | "checkbox" | "radio" | "select"

type FormField = {
  id: string
  type: FieldType
  label: string
  placeholder?: string
  required: boolean
  options?: string[]
}

type FormBuilder = {
  name: string
  description: string
  fields: FormField[]
}

export default function FormBuilderPage() {
  const [formBuilder, setFormBuilder] = useState<FormBuilder>({
    name: "",
    description: "",
    fields: []
  })
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null)
  const [draggedFieldId, setDraggedFieldId] = useState<string | null>(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const addField = (type: FieldType) => {
    const newField: FormField = {
      id: `field-${Date.now()}`,
      type,
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      placeholder: type === "text" || type === "textarea" ? "Enter text here..." : undefined,
      required: false,
      options: type === "radio" || type === "select" ? ["Option 1", "Option 2"] : undefined
    }
    setFormBuilder(prev => ({ ...prev, fields: [...prev.fields, newField] }))
    setSelectedFieldId(newField.id)
  }

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    setFormBuilder(prev => ({
      ...prev,
      fields: prev.fields.map(f => f.id === fieldId ? { ...f, ...updates } : f)
    }))
  }

  const deleteField = (fieldId: string) => {
    setFormBuilder(prev => ({
      ...prev,
      fields: prev.fields.filter(f => f.id !== fieldId)
    }))
    if (selectedFieldId === fieldId) setSelectedFieldId(null)
  }

  const handleDragStart = (fieldId: string) => {
    setDraggedFieldId(fieldId)
  }

  const handleDragOver = (e: React.DragEvent, targetFieldId: string) => {
    e.preventDefault()
    if (!draggedFieldId || draggedFieldId === targetFieldId) return

    const draggedIndex = formBuilder.fields.findIndex(f => f.id === draggedFieldId)
    const targetIndex = formBuilder.fields.findIndex(f => f.id === targetFieldId)

    const newFields = [...formBuilder.fields]
    const [removed] = newFields.splice(draggedIndex, 1)
    newFields.splice(targetIndex, 0, removed)

    setFormBuilder(prev => ({ ...prev, fields: newFields }))
  }

  const handleDragEnd = () => {
    setDraggedFieldId(null)
  }

  const saveForm = () => {
    if (!formBuilder.name.trim()) {
      toast({
        title: "Error",
        description: "Please enter a form name",
        variant: "destructive"
      })
      return
    }

    if (formBuilder.fields.length === 0) {
      toast({
        title: "Error",
        description: "Please add at least one field to the form",
        variant: "destructive"
      })
      return
    }

    // In the future, this will save to Payload CMS
    // For now, we'll just navigate back and show success
    toast({
      title: "Success",
      description: "Form created successfully"
    })
    
    router.push("/forms")
  }

  return (
    <SidebarInset>
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b">
        <div className="flex items-center gap-2 px-6 w-full justify-between">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/forms">Forms</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbItem>
                  <BreadcrumbPage>Create New Form</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {formBuilder.fields.length} {formBuilder.fields.length === 1 ? "field" : "fields"}
            </span>
            <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="lg">
                  <Eye className="mr-2 h-5 w-5" />
                  Preview
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl">{formBuilder.name || "Form Preview"}</DialogTitle>
                  {formBuilder.description && (
                    <DialogDescription className="text-base">{formBuilder.description}</DialogDescription>
                  )}
                </DialogHeader>
                <div className="space-y-6 py-4">
                  {formBuilder.fields.map((field) => (
                    <div key={field.id}>
                      <Label className="text-base font-medium mb-3 block">
                        {field.label}
                        {field.required && <span className="text-destructive ml-1">*</span>}
                      </Label>
                      {field.type === "text" && (
                        <Input placeholder={field.placeholder} className="h-12" />
                      )}
                      {field.type === "textarea" && (
                        <textarea
                          placeholder={field.placeholder}
                          className="w-full min-h-[120px] px-4 py-3 text-base border rounded-md"
                        />
                      )}
                      {field.type === "checkbox" && (
                        <div className="flex items-center gap-3">
                          <Checkbox />
                          <span className="text-base">{field.placeholder || "Checkbox option"}</span>
                        </div>
                      )}
                      {field.type === "radio" && (
                        <div className="space-y-3">
                          {field.options?.map((option, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                              <input type="radio" name={field.id} className="h-4 w-4" />
                              <span className="text-base">{option}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {field.type === "select" && (
                        <Select>
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select an option" />
                          </SelectTrigger>
                          <SelectContent>
                            {field.options?.map((option, idx) => (
                              <SelectItem key={idx} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  ))}
                  {formBuilder.fields.length > 0 && (
                    <Button className="w-full h-12 text-base" size="lg">Submit Form</Button>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            <Button size="lg" onClick={saveForm}>
              <Save className="mr-2 h-5 w-5" />
              Save Form
            </Button>
          </div>
        </div>
      </header>
      
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Field Types */}
        <div className="w-72 border-r p-6 overflow-y-auto">
          <Button
            variant="ghost"
            className="mb-6 -ml-2"
            onClick={() => router.push("/forms")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Forms
          </Button>

          <h3 className="font-semibold mb-4 text-lg">Form Details</h3>
          <div className="space-y-4 mb-6">
            <div>
              <Label htmlFor="form-name">Form Name</Label>
              <Input
                id="form-name"
                value={formBuilder.name}
                onChange={(e) => setFormBuilder(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter form name"
                className="mt-2 h-11"
              />
            </div>
            <div>
              <Label htmlFor="form-description">Description</Label>
              <Input
                id="form-description"
                value={formBuilder.description}
                onChange={(e) => setFormBuilder(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter description"
                className="mt-2 h-11"
              />
            </div>
          </div>

          <Separator className="my-6" />

          <h3 className="font-semibold mb-4 text-lg">Add Fields</h3>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start h-11 bg-transparent"
              onClick={() => addField("text")}
            >
              <Type className="mr-2 h-5 w-5" />
              Text Input
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-11 bg-transparent"
              onClick={() => addField("textarea")}
            >
              <AlignLeft className="mr-2 h-5 w-5" />
              Text Area
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-11 bg-transparent"
              onClick={() => addField("checkbox")}
            >
              <CheckSquare className="mr-2 h-5 w-5" />
              Checkbox
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-11 bg-transparent"
              onClick={() => addField("radio")}
            >
              <Circle className="mr-2 h-5 w-5" />
              Radio Buttons
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start h-11 bg-transparent"
              onClick={() => addField("select")}
            >
              <ChevronDown className="mr-2 h-5 w-5" />
              Dropdown
            </Button>
          </div>
        </div>

        {/* Center - Form Preview */}
        <div className="flex-1 p-8 overflow-y-auto bg-muted/20">
          <div className="max-w-3xl mx-auto">
            <div className="bg-background rounded-lg border p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-2">
                  {formBuilder.name || "Untitled Form"}
                </h2>
                {formBuilder.description && (
                  <p className="text-muted-foreground text-base">{formBuilder.description}</p>
                )}
              </div>

              {formBuilder.fields.length === 0 ? (
                <div className="text-center py-20 border-2 border-dashed rounded-lg">
                  <p className="text-muted-foreground text-base">
                    No fields yet. Add fields from the sidebar to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {formBuilder.fields.map((field) => (
                    <div
                      key={field.id}
                      draggable
                      onDragStart={() => handleDragStart(field.id)}
                      onDragOver={(e) => handleDragOver(e, field.id)}
                      onDragEnd={handleDragEnd}
                      onClick={() => setSelectedFieldId(field.id)}
                      className={`p-5 border-2 rounded-lg cursor-move transition-all ${
                        selectedFieldId === field.id
                          ? "border-primary bg-accent shadow-sm"
                          : "border-border hover:border-primary/50 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <GripVertical className="h-6 w-6 text-muted-foreground mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-3">
                            <Label className="font-medium text-base">
                              {field.label}
                              {field.required && <span className="text-destructive ml-1">*</span>}
                            </Label>
                          </div>

                          {field.type === "text" && (
                            <Input placeholder={field.placeholder} disabled className="h-11" />
                          )}
                          {field.type === "textarea" && (
                            <textarea
                              placeholder={field.placeholder}
                              disabled
                              className="w-full min-h-[100px] px-3 py-2 text-sm border rounded-md"
                            />
                          )}
                          {field.type === "checkbox" && (
                            <div className="flex items-center gap-3">
                              <Checkbox disabled />
                              <span className="text-sm">{field.placeholder || "Checkbox option"}</span>
                            </div>
                          )}
                          {field.type === "radio" && (
                            <div className="space-y-2">
                              {field.options?.map((option, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                  <input type="radio" disabled className="h-4 w-4" />
                                  <span className="text-sm">{option}</span>
                                </div>
                              ))}
                            </div>
                          )}
                          {field.type === "select" && (
                            <Select disabled>
                              <SelectTrigger className="h-11">
                                <SelectValue placeholder="Select an option" />
                              </SelectTrigger>
                            </Select>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation()
                            deleteField(field.id)
                          }}
                          className="flex-shrink-0"
                        >
                          <Trash2 className="h-5 w-5 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Field Properties */}
        {selectedFieldId && (
          <div className="w-80 border-l p-6 overflow-y-auto bg-background">
            <h3 className="font-semibold mb-6 text-lg flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Field Properties
            </h3>
            {(() => {
              const field = formBuilder.fields.find(f => f.id === selectedFieldId)
              if (!field) return null

              return (
                <div className="space-y-5">
                  <div>
                    <Label htmlFor="field-label">Label</Label>
                    <Input
                      id="field-label"
                      value={field.label}
                      onChange={(e) => updateField(field.id, { label: e.target.value })}
                      className="mt-2 h-11"
                    />
                  </div>

                  {(field.type === "text" || field.type === "textarea" || field.type === "checkbox") && (
                    <div>
                      <Label htmlFor="field-placeholder">Placeholder</Label>
                      <Input
                        id="field-placeholder"
                        value={field.placeholder || ""}
                        onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                        className="mt-2 h-11"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between py-2">
                    <Label htmlFor="field-required">Required Field</Label>
                    <Switch
                      id="field-required"
                      checked={field.required}
                      onCheckedChange={(checked) => updateField(field.id, { required: checked })}
                    />
                  </div>

                  {(field.type === "radio" || field.type === "select") && (
                    <div>
                      <Label className="mb-3 block">Options</Label>
                      <div className="space-y-2">
                        {field.options?.map((option, idx) => (
                          <div key={idx} className="flex gap-2">
                            <Input
                              value={option}
                              onChange={(e) => {
                                const newOptions = [...(field.options || [])]
                                newOptions[idx] = e.target.value
                                updateField(field.id, { options: newOptions })
                              }}
                              className="h-11"
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                const newOptions = field.options?.filter((_, i) => i !== idx)
                                updateField(field.id, { options: newOptions })
                              }}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const newOptions = [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`]
                            updateField(field.id, { options: newOptions })
                          }}
                          className="w-full h-10"
                        >
                          <X className="mr-2 h-4 w-4 rotate-45" />
                          Add Option
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })()}
          </div>
        )}
      </div>
    </SidebarInset>
  )
}
