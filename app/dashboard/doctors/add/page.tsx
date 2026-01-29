"use client"

import { useState } from "react"
import { ChevronUp, ChevronDown, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { MultiSelect } from "@/components/ui/multi-select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type DoctorFormData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  licenseNumber: string
  specialization: string
  departments: string[]
  yearsExperience: string
  qualification: string
  bio: string
}

const departmentOptions = [
  { value: "cardiology", label: "Cardiology" },
  { value: "orthopedics", label: "Orthopedics" },
  { value: "pediatrics", label: "Pediatrics" },
  { value: "neurology", label: "Neurology" },
  { value: "dermatology", label: "Dermatology" },
  { value: "oncology", label: "Oncology" },
  { value: "psychiatry", label: "Psychiatry" },
  { value: "radiology", label: "Radiology" },
]

export default function AddDoctorPage() {
  const [form, setForm] = useState<DoctorFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    licenseNumber: "",
    specialization: "",
    departments: [],
    yearsExperience: "",
    qualification: "",
    bio: "",
  })

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleDepartmentsChange = (departments: string[]) => {
    setForm((prev) => ({ ...prev, departments }))
  }

  const moveDepartmentUp = (index: number) => {
    if (index <= 0) return
    const newDepartments = [...form.departments]
    ;[newDepartments[index - 1], newDepartments[index]] = [
      newDepartments[index],
      newDepartments[index - 1],
    ]
    setForm((prev) => ({ ...prev, departments: newDepartments }))
  }

  const moveDepartmentDown = (index: number) => {
    if (index >= form.departments.length - 1) return
    const newDepartments = [...form.departments]
    ;[newDepartments[index + 1], newDepartments[index]] = [
      newDepartments[index],
      newDepartments[index + 1],
    ]
    setForm((prev) => ({ ...prev, departments: newDepartments }))
  }

  const removeDepartment = (deptValue: string) => {
    setForm((prev) => ({
      ...prev,
      departments: prev.departments.filter((d) => d !== deptValue),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Doctor form submitted:", form)
  }

  const selectedDepartments = form.departments
    .map(
      (dept) =>
        departmentOptions.find((opt) => opt.value === dept)?.label || dept
    )
    .filter(Boolean)

  return (
    <div className="flex-1 bg-muted/30 p-6 md:p-8">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">Add Doctor</h1>
          <p className="text-sm text-muted-foreground">
            Create a new doctor profile with all required information.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Info */}
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Basic details about the doctor.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="John"
                      value={form.firstName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Doe"
                      value={form.lastName}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={handleInputChange}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Professional Info */}
            <Card>
              <CardHeader>
                <CardTitle>Professional Information</CardTitle>
                <CardDescription>Medical credentials and experience.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="licenseNumber">License Number</Label>
                  <Input
                    id="licenseNumber"
                    name="licenseNumber"
                    placeholder="MD-123456"
                    value={form.licenseNumber}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="qualification">Qualification</Label>
                  <Input
                    id="qualification"
                    name="qualification"
                    placeholder="MBBS, MD (Internal Medicine)"
                    value={form.qualification}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="specialization">Specialization</Label>
                    <Input
                      id="specialization"
                      name="specialization"
                      placeholder="Cardiology"
                      value={form.specialization}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="yearsExperience">Years of Experience</Label>
                    <Input
                      id="yearsExperience"
                      name="yearsExperience"
                      type="number"
                      placeholder="10"
                      value={form.yearsExperience}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="bio">Bio</Label>
                  <textarea
                    id="bio"
                    name="bio"
                    placeholder="Write a brief bio about the doctor..."
                    value={form.bio}
                    onChange={handleInputChange}
                    className="min-h-32 rounded-md border border-input bg-background px-3 py-2 text-base"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Departments */}
            <Card>
              <CardHeader>
                <CardTitle>Select Departments</CardTitle>
                <CardDescription>
                  Choose one or more departments this doctor works in.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <MultiSelect
                  value={form.departments}
                  onChange={handleDepartmentsChange}
                  options={departmentOptions}
                  placeholder="Select departments..."
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Selected Departments */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-lg">Selected Departments</CardTitle>
                <CardDescription>
                  {form.departments.length} department(s) selected
                </CardDescription>
              </CardHeader>
              <CardContent>
                {form.departments.length > 0 ? (
                  <div className="space-y-2">
                    {selectedDepartments.map((dept, index) => (
                      <div
                        key={`${dept}-${index}`}
                        className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card p-3 group"
                      >
                        <span className="text-sm font-medium flex-1 truncate">
                          {dept}
                        </span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() =>
                              moveDepartmentUp(index)
                            }
                            disabled={index === 0}
                            type="button"
                            title="Move up"
                          >
                            <ChevronUp className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() =>
                              moveDepartmentDown(index)
                            }
                            disabled={index === selectedDepartments.length - 1}
                            type="button"
                            title="Move down"
                          >
                            <ChevronDown className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive hover:text-destructive"
                            onClick={() => removeDepartment(form.departments[index])}
                            type="button"
                            title="Remove"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No departments selected yet
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="mt-4 grid gap-2">
              <Button type="submit" className="w-full">
                Create Doctor
              </Button>
              <Button variant="outline" className="w-full" type="button">
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
