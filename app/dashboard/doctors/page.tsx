"use client"

import { useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Link from "next/link"

type Doctor = {
  id: string
  firstName: string
  lastName: string
  specialization: string
  departments: string[]
  email: string
  phone: string
  yearsExperience: string
  createdAt: string
}

const initialDoctors: Doctor[] = [
  {
    id: "doc-001",
    firstName: "Amina",
    lastName: "Rahman",
    specialization: "Cardiology",
    departments: ["Cardiology", "Internal Medicine"],
    email: "amina@hospital.com",
    phone: "+1 (555) 123-4567",
    yearsExperience: "12",
    createdAt: "Today, 09:30 AM",
  },
  {
    id: "doc-002",
    firstName: "Rayan",
    lastName: "Chowdhury",
    specialization: "Orthopedics",
    departments: ["Orthopedics"],
    email: "rayan@hospital.com",
    phone: "+1 (555) 234-5678",
    yearsExperience: "8",
    createdAt: "Yesterday, 05:10 PM",
  },
  {
    id: "doc-003",
    firstName: "Sofia",
    lastName: "Karim",
    specialization: "Pediatrics",
    departments: ["Pediatrics", "Emergency"],
    email: "sofia@hospital.com",
    phone: "+1 (555) 345-6789",
    yearsExperience: "10",
    createdAt: "2 days ago, 11:45 AM",
  },
]

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState(initialDoctors)

  const handleDelete = (id: string) => {
    setDoctors((prev) => prev.filter((doctor) => doctor.id !== id))
  }

  return (
    <div className="flex-1 bg-muted/30 p-6 md:p-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Doctors</h1>
            <p className="text-sm text-muted-foreground">
              Manage all doctors and their department assignments.
            </p>
          </div>
          <Button asChild>
            <Link href="/dashboard/doctors/add">
              <Plus className="mr-2 h-4 w-4" />
              Add Doctor
            </Link>
          </Button>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Doctor List</CardTitle>
            <CardDescription>
              All registered doctors with their specializations and departments.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Specialization</TableHead>
                  <TableHead>Departments</TableHead>
                  <TableHead className="hidden md:table-cell">Experience</TableHead>
                  <TableHead className="hidden lg:table-cell">Email</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doctors.map((doctor) => (
                  <TableRow key={doctor.id}>
                    <TableCell className="font-medium">
                      {doctor.firstName} {doctor.lastName}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {doctor.specialization}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {doctor.departments.slice(0, 2).map((dept) => (
                          <Badge key={dept} variant="secondary">
                            {dept}
                          </Badge>
                        ))}
                        {doctor.departments.length > 2 && (
                          <Badge variant="secondary">
                            +{doctor.departments.length - 2}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {doctor.yearsExperience} years
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {doctor.email}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label={`Edit ${doctor.firstName}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(doctor.id)}
                          aria-label={`Delete ${doctor.firstName}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
