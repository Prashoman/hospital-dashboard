"use client"

import { useMemo, useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"

import Modal from "@/components/common/Modal"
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
import RichEditor from "@/components/common/RichEditor"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

type DepartmentStatus = "Active" | "Closed" | "Maintenance"

type Department = {
	id: string
	title: string
	status: DepartmentStatus
	description: string
	updatedAt: string
}

const statusVariant: Record<
	DepartmentStatus,
	"success" | "warning" | "secondary"
> = {
	Active: "success",
	Closed: "secondary",
	Maintenance: "warning",
}

const initialDepartments: Department[] = [
	{
		id: "dept-001",
		title: "Cardiology",
		status: "Active",
		description:
			"Comprehensive cardiac care including diagnostics, interventional procedures, and cardiac rehabilitation services.",
		updatedAt: "Today, 09:30 AM",
	},
	{
		id: "dept-002",
		title: "Orthopedics",
		status: "Active",
		description:
			"Specialized treatment for bone, joint, and muscle disorders with advanced surgical techniques.",
		updatedAt: "Yesterday, 05:10 PM",
	},
	{
		id: "dept-003",
		title: "Pediatrics",
		status: "Maintenance",
		description:
			"Dedicated pediatric care facility with neonatal intensive care unit and emergency services.",
		updatedAt: "2 days ago, 11:45 AM",
	},
]

const emptyForm = {
	title: "",
	status: "Active" as DepartmentStatus,
	description: "",
}

function stripHtml(html: string) {
	return html.replace(/<[^>]*>/g, "").trim()
}

export default function DepartmentPage() {
	const [departments, setDepartments] = useState(initialDepartments)
	const [modalOpen, setModalOpen] = useState(false)
	const [editingId, setEditingId] = useState<string | null>(null)
	const [form, setForm] = useState(emptyForm)

	const isEditing = editingId !== null

	const modalTitle = useMemo(
		() => (isEditing ? "Edit Department" : "Add Department"),
		[isEditing]
	)

	const modalDescription = useMemo(
		() =>
			isEditing
				? "Update department details and save changes."
				: "Add a new department with title, status, and description.",
		[isEditing]
	)

	const openAddModal = () => {
		setEditingId(null)
		setForm(emptyForm)
		setModalOpen(true)
	}

	const openEditModal = (item: Department) => {
		setEditingId(item.id)
		setForm({
			title: item.title,
			status: item.status,
			description: item.description,
		})
		setModalOpen(true)
	}

	const handleSave = () => {
		if (!form.title.trim()) return

		if (isEditing) {
			setDepartments((prev) =>
				prev.map((item) =>
					item.id === editingId
						? {
								...item,
								title: form.title,
								status: form.status,
								description: form.description,
								updatedAt: "Just now",
							}
						: item
				)
			)
		} else {
			const newItem: Department = {
				id: `dept-${Date.now()}`,
				title: form.title,
				status: form.status,
				description: form.description,
				updatedAt: "Just now",
			}
			setDepartments((prev) => [newItem, ...prev])
		}

		setModalOpen(false)
		setEditingId(null)
		setForm(emptyForm)
	}

	const handleDelete = (id: string) => {
		setDepartments((prev) => prev.filter((item) => item.id !== id))
	}

	return (
		<div className="flex-1 bg-muted/30 p-6 md:p-8">
			<div className="mx-auto w-full max-w-6xl space-y-6">
				<header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
					<div>
						<h1 className="text-2xl font-semibold tracking-tight">Departments</h1>
						<p className="text-sm text-muted-foreground">
							Manage hospital departments, status, and descriptions.
						</p>
					</div>
					<Button onClick={openAddModal}>
						<Plus className="mr-2 h-4 w-4" />
						Add Department
					</Button>
				</header>

				<Card>
					<CardHeader>
						<CardTitle>Department List</CardTitle>
						<CardDescription>
							All departments and their current status.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Department</TableHead>
									<TableHead>Status</TableHead>
									<TableHead className="hidden lg:table-cell">
										Description
									</TableHead>
									<TableHead className="text-right">Actions</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{departments.map((item) => (
									<TableRow key={item.id}>
										<TableCell className="font-medium">{item.title}</TableCell>
										<TableCell>
											<Badge variant={statusVariant[item.status]}>
												{item.status}
											</Badge>
										</TableCell>
										<TableCell className="hidden lg:table-cell">
											<p className="line-clamp-2 max-w-sm text-sm text-muted-foreground">
												{stripHtml(item.description)}
											</p>
										</TableCell>
										<TableCell className="text-right">
											<div className="flex items-center justify-end gap-2">
												<Button
													variant="outline"
													size="icon"
													onClick={() => openEditModal(item)}
													aria-label={`Edit ${item.title}`}
												>
													<Pencil className="h-4 w-4" />
												</Button>
												<Button
													variant="ghost"
													size="icon"
													onClick={() => handleDelete(item.id)}
													aria-label={`Delete ${item.title}`}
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

			<Modal
				open={modalOpen}
				onOpenChange={setModalOpen}
				title={modalTitle}
				description={modalDescription}
				className="max-w-2xl"
				footer={
					<>
						<Button variant="outline" onClick={() => setModalOpen(false)}>
							Cancel
						</Button>
						<Button onClick={handleSave}>
							{isEditing ? "Save Changes" : "Create Department"}
						</Button>
					</>
				}
			>
				<div className="grid gap-4">
					<div className="grid gap-2">
						<Label htmlFor="dept-title">Department Title</Label>
						<Input
							id="dept-title"
							placeholder="Cardiology"
							value={form.title}
							onChange={(event) =>
								setForm((prev) => ({ ...prev, title: event.target.value }))
							}
						/>
					</div>

					<div className="grid gap-2">
						<Label htmlFor="dept-status">Status</Label>
						<Select
							id="dept-status"
							value={form.status}
							onChange={(event) =>
								setForm((prev) => ({
									...prev,
									status: event.target.value as DepartmentStatus,
								}))
							}
						>
							<option value="Active">Active</option>
							<option value="Closed">Closed</option>
							<option value="Maintenance">Maintenance</option>
						</Select>
					</div>

					<div className="grid gap-2">
						<Label>Description</Label>
						<RichEditor
							value={form.description}
							onChange={(value) =>
								setForm((prev) => ({ ...prev, description: value }))
							}
							placeholder="Write department details and services..."
						/>
					</div>
				</div>
			</Modal>
		</div>
	)
}
