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

type SpecialistStatus = "Active" | "On Leave" | "Inactive"

type Specialist = {
	id: string
	name: string
	title: string
	status: SpecialistStatus
	description: string
	updatedAt: string
}

const statusVariant: Record<
	SpecialistStatus,
	"success" | "warning" | "secondary"
> = {
	Active: "success",
	"On Leave": "warning",
	Inactive: "secondary",
}

const initialSpecialists: Specialist[] = [
	{
		id: "spec-001",
		name: "Dr. Amina Rahman",
		title: "Cardiology Consultant",
		status: "Active",
		description:
			"Experienced interventional cardiologist with 12+ years in acute care.",
		updatedAt: "Today, 09:30 AM",
	},
	{
		id: "spec-002",
		name: "Dr. Rayan Chowdhury",
		title: "Orthopedic Surgeon",
		status: "On Leave",
		description:
			"Specialized in sports injuries and minimally invasive procedures.",
		updatedAt: "Yesterday, 05:10 PM",
	},
	{
		id: "spec-003",
		name: "Dr. Sofia Karim",
		title: "Pediatric Specialist",
		status: "Active",
		description:
			"Focus on neonatal intensive care and pediatric emergency response.",
		updatedAt: "2 days ago, 11:45 AM",
	},
]

const emptyForm = {
	name: "",
	title: "",
	status: "Active" as SpecialistStatus,
	description: "",
}

function stripHtml(html: string) {
	return html.replace(/<[^>]*>/g, "").trim()
}

export default function SpecialistsPage() {
	const [specialists, setSpecialists] = useState(initialSpecialists)
	const [modalOpen, setModalOpen] = useState(false)
	const [editingId, setEditingId] = useState<string | null>(null)
	const [form, setForm] = useState(emptyForm)

	const isEditing = editingId !== null

	const modalTitle = useMemo(
		() => (isEditing ? "Edit Specialist" : "Add Specialist"),
		[isEditing]
	)

	const modalDescription = useMemo(
		() =>
			isEditing
				? "Update specialist details and save changes."
				: "Add a new specialist with title, status, and description.",
		[isEditing]
	)

	const openAddModal = () => {
		setEditingId(null)
		setForm(emptyForm)
		setModalOpen(true)
	}

	const openEditModal = (item: Specialist) => {
		setEditingId(item.id)
		setForm({
			name: item.name,
			title: item.title,
			status: item.status,
			description: item.description,
		})
		setModalOpen(true)
	}

	const handleSave = () => {
		if (!form.title.trim()) return

		if (isEditing) {
			setSpecialists((prev) =>
				prev.map((item) =>
					item.id === editingId
						? {
								...item,
								name: form.title,
								title: form.title,
								status: form.status,
								description: form.description,
								updatedAt: "Just now",
							}
						: item
				)
			)
		} else {
			const newItem: Specialist = {
				id: `spec-${Date.now()}`,
				name: form.title,
				title: form.title,
				status: form.status,
				description: form.description,
				updatedAt: "Just now",
			}
			setSpecialists((prev) => [newItem, ...prev])
		}

		setModalOpen(false)
		setEditingId(null)
		setForm(emptyForm)
	}

	const handleDelete = (id: string) => {
		setSpecialists((prev) => prev.filter((item) => item.id !== id))
	}

	return (
		<div className="flex-1 bg-muted/30 p-6 md:p-8">
			<div className="mx-auto w-full max-w-6xl space-y-6">
				<header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
					<div>
						<h1 className="text-2xl font-semibold tracking-tight">Specialists</h1>
						<p className="text-sm text-muted-foreground">
							Manage specialist profiles, availability, and descriptions.
						</p>
					</div>
					<Button onClick={openAddModal}>
						<Plus className="mr-2 h-4 w-4" />
						Add Specialist
					</Button>
				</header>

				<Card>
					<CardHeader>
						<CardTitle>Specialist List</CardTitle>
						<CardDescription>
							Latest profiles and status across departments.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Specialist</TableHead>
									<TableHead>Title</TableHead>
									<TableHead>Status</TableHead>
									<TableHead className="hidden lg:table-cell">
										Description
									</TableHead>
									<TableHead className="text-right">Actions</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{specialists.map((item) => (
									<TableRow key={item.id}>
										<TableCell className="font-medium">{item.name}</TableCell>
										<TableCell className="text-muted-foreground">
											{item.title}
										</TableCell>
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
													aria-label={`Edit ${item.name}`}
												>
													<Pencil className="h-4 w-4" />
												</Button>
												<Button
													variant="ghost"
													size="icon"
													onClick={() => handleDelete(item.id)}
													aria-label={`Delete ${item.name}`}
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
							{isEditing ? "Save Changes" : "Create Specialist"}
						</Button>
					</>
				}
			>
				<div className="grid gap-4">
					<div className="grid gap-2">
						<Label htmlFor="spec-title">Title</Label>
						<Input
							id="spec-title"
							placeholder="Cardiology Consultant"
							value={form.title}
							onChange={(event) =>
								setForm((prev) => ({ ...prev, title: event.target.value }))
							}
						/>
					</div>

					<div className="grid gap-2">
						<Label htmlFor="spec-status">Status</Label>
						<Select
							id="spec-status"
							value={form.status}
							onChange={(event) =>
								setForm((prev) => ({
									...prev,
									status: event.target.value as SpecialistStatus,
								}))
							}
						>
							<option value="Active">Active</option>
							<option value="On Leave">On Leave</option>
							<option value="Inactive">Inactive</option>
						</Select>
					</div>

					<div className="grid gap-2">
						<Label>Description</Label>
						<RichEditor
							value={form.description}
							onChange={(value) =>
								setForm((prev) => ({ ...prev, description: value }))
							}
							placeholder="Write a short profile or specialist note..."
						/>
					</div>
				</div>
			</Modal>
		</div>
	)
}
