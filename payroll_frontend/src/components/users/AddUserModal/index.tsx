import { Button, Form, Input, InputNumber, Modal, Select } from 'antd'
import {
  GRADE_OPTIONS,
  NOTCH_OPTIONS,
  PF_TIER_OPTIONS,
  TAX_RELIEF_OPTIONS,
  TAX_YEAR,
} from '../../../constants'
import type { CreateEmployeeInput } from '../../../interfaces'
import { formatCurrency, getBasicSalary } from '../../../utils'
import './AddUserModal.css'

interface AddUserModalProps {
  open: boolean
  onClose: () => void
  onCreate: (input: CreateEmployeeInput) => void
}

const taxReliefOptions = TAX_RELIEF_OPTIONS.map((option) => ({
  value: option.code,
  label: `${option.category} (${option.code})`,
}))

/** Modal form for creating an employee record. */
const AddUserModal = ({ open, onClose, onCreate }: AddUserModalProps) => {
  const [form] = Form.useForm<CreateEmployeeInput>()

  const handleClose = () => {
    form.resetFields()
    onClose()
  }

  const handleFinish = (values: CreateEmployeeInput) => {
    onCreate({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      employeeId: values.employeeId?.trim() || undefined,
      grade: values.grade,
      notch: values.notch,
      pfPercent: values.pfPercent ?? 0,
      taxReliefCode: values.taxReliefCode || undefined,
      taxReliefAmount: values.taxReliefAmount,
      taxReliefYear: values.taxReliefYear ?? TAX_YEAR,
    })
    form.resetFields()
  }

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      width={640}
      className="payroll-modal"
      styles={{ body: { maxHeight: '70vh', overflowY: 'auto' } }}
      title={
        <div className="add-user-modal__heading">
          <span className="add-user-modal__title">Add New User</span>
          <span className="add-user-modal__subtitle">
            Fields marked with * are compulsory. Employee ID, salary grade, and notch are optional.
          </span>
        </div>
      }
      footer={
        <div className="add-user-modal__footer">
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="primary" onClick={() => form.submit()}>
            Create User
          </Button>
        </div>
      }
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        initialValues={{ pfPercent: 0, taxReliefYear: TAX_YEAR }}
      >
        <div className="form-stack">
          <div className="form-stack">
            <div className="form-section-heading">
              <span className="form-section-heading__title">Required Information</span>
              <span className="form-section-heading__badge">Compulsory</span>
            </div>

            <div className="form-grid">
              <Form.Item
                name="firstName"
                label="First name *"
                rules={[{ required: true, message: 'Enter the first name' }]}
              >
                <Input placeholder="e.g. Ama" />
              </Form.Item>
              <Form.Item
                name="lastName"
                label="Last name *"
                rules={[{ required: true, message: 'Enter the last name' }]}
              >
                <Input placeholder="e.g. Darko" />
              </Form.Item>
            </div>

            <Form.Item
              name="email"
              label="Email *"
              rules={[
                { required: true, message: 'Enter the employee email' },
                { type: 'email', message: 'Enter a valid email address' },
              ]}
            >
              <Input placeholder="ama.darko@payrollgh.com" />
            </Form.Item>
          </div>

          <div className="form-section">
            <div className="form-section-heading">
              <span className="form-section-heading__title">Employment &amp; Pay Structure</span>
              <span className="form-section-heading__badge">Optional</span>
            </div>

            <div className="form-grid">
              <Form.Item name="employeeId" label="Employee ID">
                <Input className="font-mono" placeholder="e.g. EMP-015" />
              </Form.Item>
              <Form.Item label="Basic Salary Preview" shouldUpdate>
                {() => {
                  const basicPreview = getBasicSalary(
                    form.getFieldValue('grade'),
                    form.getFieldValue('notch'),
                  )

                  return (
                    <div
                      className={`salary-preview${basicPreview ? ' salary-preview--assigned' : ''}`}
                    >
                      {basicPreview ? formatCurrency(basicPreview) : 'Not assigned'}
                    </div>
                  )
                }}
              </Form.Item>
            </div>

            <div className="form-grid">
              <Form.Item name="grade" label="Salary grade">
                <Select allowClear placeholder="Not assigned" options={GRADE_OPTIONS} />
              </Form.Item>
              <Form.Item name="notch" label="Salary notch">
                <Select allowClear placeholder="Not assigned" options={NOTCH_OPTIONS} />
              </Form.Item>
            </div>
          </div>

          <div className="form-section">
            <div className="form-section-heading">
              <span className="form-section-heading__title">Provident Fund &amp; Tax Relief</span>
              <span className="form-section-heading__badge">Optional</span>
            </div>

            <div className="form-grid">
              <Form.Item name="pfPercent" label="Provident Fund">
                <Select options={PF_TIER_OPTIONS} />
              </Form.Item>
              <Form.Item name="taxReliefCode" label="Tax Relief Category">
                <Select allowClear placeholder="None" options={taxReliefOptions} />
              </Form.Item>
            </div>

            <div className="form-grid">
              <Form.Item name="taxReliefAmount" label="Annual Relief (GHS)">
                <InputNumber
                  className="add-user-modal__number font-mono"
                  min={0}
                  step={0.01}
                  placeholder="e.g. 1200.00"
                />
              </Form.Item>
              <Form.Item name="taxReliefYear" label="Tax Year">
                <InputNumber
                  className="add-user-modal__number font-mono"
                  min={2024}
                  max={2035}
                  precision={0}
                />
              </Form.Item>
            </div>
          </div>
        </div>
      </Form>
    </Modal>
  )
}

export default AddUserModal
