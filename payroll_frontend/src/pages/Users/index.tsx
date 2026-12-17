import { useState } from 'react'
import { App as AntApp, Tag } from 'antd'
import Header from '../../components/layout/Header'
import MainContent from '../../components/layout/MainContent'
import AddUserModal from '../../components/users/AddUserModal'
import UserDetailModal from '../../components/users/UserDetailModal'
import UsersSummary from '../../components/users/UsersSummary'
import UsersTable from '../../components/users/UsersTable'
import UsersToolbar from '../../components/users/UsersToolbar'
import { PAGE_META } from '../../config/pages'
import { ROUTES } from '../../config/routes'
import { PAGE_SIZE } from '../../constants'
import { useEmployees } from '../../hooks'
import type { CreateEmployeeInput, Employee, UpdateEmployeeInput } from '../../interfaces'
import './UsersPage.css'

const UsersPage = () => {
  const { message, modal } = AntApp.useApp()
  const {
    employees,
    filteredEmployees,
    metrics,
    searchQuery,
    setSearchQuery,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  } = useEmployees()

  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)

  const meta = PAGE_META[ROUTES.users]
  const selectedEmployee = employees.find((employee) => employee.id === selectedId) ?? null

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const rangeStart = filteredEmployees.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(safePage * PAGE_SIZE, filteredEmployees.length)

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setPage(1)
  }

  const handleInspect = (employee: Employee) => {
    setSelectedId(employee.id)
    setDetailOpen(true)
  }

  const handleCloseDetail = () => {
    setDetailOpen(false)
  }

  const handleDetailAfterClose = () => {
    setSelectedId(null)
  }

  const handleSave = (input: UpdateEmployeeInput) => {
    if (!selectedEmployee) return
    updateEmployee(selectedEmployee.id, input)
    message.success('Employee details updated.')
  }

  const handleDelete = () => {
    if (!selectedEmployee) return

    modal.confirm({
      title: 'Delete employee?',
      content: `${selectedEmployee.name} will be removed from the payroll directory. This action cannot be undone.`,
      okText: 'Delete',
      okButtonProps: { danger: true },
      cancelText: 'Cancel',
      onOk: () => {
        const nextPage = Math.min(page, Math.max(1, Math.ceil((filteredEmployees.length - 1) / PAGE_SIZE)))
        deleteEmployee(selectedEmployee.id)
        setPage(nextPage)
        handleCloseDetail()
        message.success('Employee deleted.')
      },
    })
  }

  const handleCreate = (input: CreateEmployeeInput) => {
    addEmployee(input)
    setAddOpen(false)
    setPage(1)
    message.success('User created.')
  }

  return (
    <>
      <Header
        title={meta.title}
        description={meta.description}
        extra={
          <Tag className="page-header__pill" variant="filled">
            {employees.length} Employees
          </Tag>
        }
      />

      <MainContent>
        <UsersSummary metrics={metrics} />

        <section className="users-directory" aria-label="Users directory">
          <UsersToolbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            total={filteredEmployees.length}
            onAddClick={() => setAddOpen(true)}
          />

          <UsersTable
            data={filteredEmployees}
            total={filteredEmployees.length}
            page={safePage}
            onPageChange={setPage}
            onInspect={handleInspect}
          />
        </section>
      </MainContent>

      <UserDetailModal
        employee={selectedEmployee}
        open={detailOpen}
        onClose={handleCloseDetail}
        onAfterClose={handleDetailAfterClose}
        onSave={handleSave}
        onDelete={handleDelete}
      />

      <AddUserModal open={addOpen} onClose={() => setAddOpen(false)} onCreate={handleCreate} />
    </>
  )
}

export default UsersPage
