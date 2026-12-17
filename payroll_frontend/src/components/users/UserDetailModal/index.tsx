import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { Avatar, Button, Form, Input, Modal, Select } from 'antd'
import { useEffect, useState } from 'react'
import {
  GRADE_OPTIONS,
  NOTCH_OPTIONS,
  PF_ENROLMENT_OPTIONS,
  TAX_RELIEF_OPTIONS,
} from '../../../constants'
import type { EditEmployeeFormValues, Employee, UpdateEmployeeInput } from '../../../interfaces'
import {
  calculateEmployeeTotals,
  formatCurrency,
  formatGradeNotch,
  getInitials,
} from '../../../utils'
import AmountRow from '../../common/AmountRow'
import DetailField from '../../common/DetailField'
import DetailPanel from '../../common/DetailPanel'
import StatusTag from '../../common/StatusTag'
import './UserDetailModal.css'

interface UserDetailModalProps {
  employee: Employee | null
  open: boolean
  onClose: () => void
  onAfterClose: () => void
  onSave: (input: UpdateEmployeeInput) => void
  onDelete: () => void
}

const taxReliefOptions = TAX_RELIEF_OPTIONS.map((option) => ({
  value: option.code,
  label: `${option.category} (${option.code})`,
}))

/** Read-only compensation profile with an inline edit mode. */
const UserDetailModal = ({
  employee,
  open,
  onClose,
  onAfterClose,
  onSave,
  onDelete,
}: UserDetailModalProps) => {
  const [editing, setEditing] = useState(false)
  const [form] = Form.useForm<EditEmployeeFormValues>()

  // Populate the edit form after it mounts, never while it is unmounted.
  useEffect(() => {
    if (!editing || !employee) return

    form.setFieldsValue({
      name: employee.name,
      email: employee.email,
      grade: employee.grade ?? 'G1',
      notch: employee.notch ?? 'N1',
      pfEnrolled: employee.pfEnrolled ? 'true' : 'false',
      taxReliefCode: employee.taxRelief?.code,
    })
  }, [editing, employee, form])

  if (!employee) return null

  const totals = calculateEmployeeTotals(employee)
  const initials = getInitials(employee.name)

  const resetForm = () => {
    if (editing) {
      form.resetFields()
    }
    setEditing(false)
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const handleStartEdit = () => {
    setEditing(true)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      onSave({
        name: values.name,
        email: values.email,
        grade: values.grade,
        notch: values.notch,
        pfEnrolled: values.pfEnrolled === 'true',
        taxReliefCode: values.taxReliefCode,
      })
      setEditing(false)
    } catch {
      // Ant Design displays field-level validation messages.
    }
  }

  const handleDelete = () => {
    resetForm()
    onDelete()
  }

  const footer = (
    <div className="user-modal__footer">
      <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>
        Delete
      </Button>

      {editing ? (
        <div className="user-modal__footer-actions">
          <Button onClick={resetForm}>Cancel</Button>
          <Button type="primary" onClick={handleSubmit}>
            Save Changes
          </Button>
        </div>
      ) : (
        <div className="user-modal__footer-actions">
          <Button icon={<EditOutlined />} onClick={handleStartEdit}>
            Edit
          </Button>
          <Button type="primary" onClick={handleClose}>
            Done
          </Button>
        </div>
      )}
    </div>
  )

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={footer}
      width={760}
      className="payroll-modal"
      title={
        <div className="user-modal__identity">
          <Avatar className="user-modal__avatar" size={44}>
            {initials}
          </Avatar>
          <span className="user-modal__identity-text">
            <span className="user-modal__name">{employee.name}</span>
            <span className="user-modal__meta">
              {employee.email} · {formatGradeNotch(employee.grade, employee.notch)}
            </span>
          </span>
        </div>
      }
      styles={{ body: { maxHeight: '70vh', overflowY: 'auto' } }}
      afterClose={onAfterClose}
    >
      {editing ? (
        <Form form={form} layout="vertical" requiredMark={false}>
          <div className="form-stack">
            <div className="form-grid">
              <Form.Item
                name="name"
                label="Full Name"
                rules={[{ required: true, message: 'Enter the employee name' }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Enter the employee email' },
                  { type: 'email', message: 'Enter a valid email address' },
                ]}
              >
                <Input />
              </Form.Item>
            </div>

            <div className="form-grid">
              <Form.Item
                name="grade"
                label="Salary Grade"
                rules={[{ required: true, message: 'Select a salary grade' }]}
              >
                <Select options={GRADE_OPTIONS} />
              </Form.Item>
              <Form.Item
                name="notch"
                label="Salary Notch"
                rules={[{ required: true, message: 'Select a salary notch' }]}
              >
                <Select options={NOTCH_OPTIONS} />
              </Form.Item>
            </div>

            <div className="form-grid">
              <Form.Item
                name="pfEnrolled"
                label="Provident Fund"
                rules={[{ required: true, message: 'Select a provident fund status' }]}
              >
                <Select options={PF_ENROLMENT_OPTIONS} />
              </Form.Item>
              <Form.Item name="taxReliefCode" label="Tax Relief Category">
                <Select
                  allowClear
                  placeholder="No relief assigned"
                  options={taxReliefOptions}
                />
              </Form.Item>
            </div>
          </div>
        </Form>
      ) : (
        <div className="user-modal__view">
          <div className="user-modal__summary">
            <DetailField
              label="Grade & Notch"
              value={formatGradeNotch(employee.grade, employee.notch)}
              mono
            />
            <DetailField label="Basic Salary" value={formatCurrency(employee.basic)} mono />
            <DetailField
              label="Provident Fund"
              value={employee.pfEnrolled ? 'Enrolled' : 'Not Enrolled'}
            />
            <DetailField
              label="Net Pay"
              value={formatCurrency(totals.netPay)}
              primary
            />
          </div>

          <div className="user-modal__split">
            <DetailPanel title="Earnings & Allowances" caption="Monthly">
              <AmountRow label="Basic Salary" value={employee.basic} />
              {employee.allowances.map((allowance) => (
                <AmountRow
                  key={`${allowance.code}-${allowance.name}`}
                  label={`${allowance.name} (${allowance.code})`}
                  value={allowance.amount}
                />
              ))}
              <AmountRow
                label="Total Earnings"
                value={totals.totalEarnings}
                variant="total"
              />
            </DetailPanel>

            <DetailPanel title="Deductions" caption="Statutory & PAYE">
              {employee.deductions.map((deduction) => (
                <AmountRow
                  key={`${deduction.code}-${deduction.name}`}
                  label={deduction.name}
                  value={deduction.amount}
                />
              ))}
              {employee.pfEnrolled ? (
                <AmountRow
                  label={`Employee Provident Fund (${employee.pfEmployeePct}%)`}
                  value={totals.pfEmployeeAmount}
                />
              ) : null}
              <AmountRow
                label="Total Deductions"
                value={totals.deductionsTotal}
                variant="total"
                tone="danger"
              />
            </DetailPanel>
          </div>

          <div className="user-modal__split">
            <DetailPanel
              title="Provident Fund"
              variant="plain"
              caption={
                employee.pfEnrolled ? (
                  <StatusTag label="Enrolled" tone="success" />
                ) : (
                  <StatusTag label="Not Enrolled" />
                )
              }
            >
              {employee.pfEnrolled ? (
                <>
                  <AmountRow
                    label={`Employee Contribution (${employee.pfEmployeePct}%)`}
                    value={totals.pfEmployeeAmount}
                  />
                  <AmountRow
                    label={`Employer Contribution (${employee.pfEmployerPct}%)`}
                    value={totals.pfEmployerAmount}
                  />
                </>
              ) : (
                <p className="user-modal__muted">
                  Employee is not currently enrolled in the Provident Fund.
                </p>
              )}
            </DetailPanel>

            <DetailPanel
              title="Tax Relief"
              variant="plain"
              caption={employee.taxRelief ? String(employee.taxRelief.year) : '—'}
            >
              {employee.taxRelief ? (
                <>
                  <DetailField
                    label="Category"
                    value={`${employee.taxRelief.category} (${employee.taxRelief.code})`}
                  />
                  <AmountRow
                    label="Annual Relief"
                    value={employee.taxRelief.annualAmount}
                  />
                </>
              ) : (
                <p className="user-modal__muted">
                  No tax relief assigned for the current tax year.
                </p>
              )}
            </DetailPanel>
          </div>

          <div className="user-modal__net-banner">
            <div>
              <span className="user-modal__net-label">Estimated Monthly Net Pay</span>
              <p className="user-modal__net-sub">
                After statutory deductions, PAYE, and employee PF
              </p>
            </div>
            <span className="user-modal__net-value">{formatCurrency(totals.netPay)}</span>
          </div>
        </div>
      )}
    </Modal>
  )
}

export default UserDetailModal
