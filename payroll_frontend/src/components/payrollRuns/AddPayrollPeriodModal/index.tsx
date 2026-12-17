import { Button, Form, Input, InputNumber, Modal, Select } from 'antd'
import { PAYROLL_MONTHS, PAYROLL_PERIOD_DEFAULT_YEAR } from '../../../constants'
import type { CreatePayrollPeriodInput } from '../../../interfaces'
import './AddPayrollPeriodModal.css'

interface AddPayrollPeriodModalProps {
  open: boolean
  onClose: () => void
  onCreate: (input: CreatePayrollPeriodInput) => void
}

const monthOptions = PAYROLL_MONTHS.map((month) => ({ value: month, label: month }))

/** Modal form for defining a new payroll cycle. */
const AddPayrollPeriodModal = ({ open, onClose, onCreate }: AddPayrollPeriodModalProps) => {
  const [form] = Form.useForm<CreatePayrollPeriodInput>()

  const handleClose = () => {
    form.resetFields()
    onClose()
  }

  const handleFinish = (values: CreatePayrollPeriodInput) => {
    onCreate({
      name: values.name.trim(),
      year: values.year,
      startMonth: values.startMonth,
      endMonth: values.endMonth,
    })
    form.resetFields()
  }

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      width={560}
      className="payroll-modal"
      title={
        <div className="add-period-modal__heading">
          <span className="add-period-modal__title">Add Payroll Period</span>
          <span className="add-period-modal__subtitle">
            Define a new payroll cycle by name, year, start month, and end month.
          </span>
        </div>
      }
      footer={
        <div className="add-period-modal__footer">
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="primary" onClick={() => form.submit()}>
            Save Period
          </Button>
        </div>
      }
    >
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        initialValues={{
          name: '',
          year: PAYROLL_PERIOD_DEFAULT_YEAR,
          startMonth: 'January',
          endMonth: 'January',
        }}
      >
        <div className="add-period-modal__grid add-period-modal__grid--name">
          <Form.Item
            name="name"
            label="Period Name"
            rules={[{ required: true, message: 'Enter a period name' }]}
          >
            <Input placeholder="e.g. January 2027" />
          </Form.Item>
          <Form.Item
            name="year"
            label="Year"
            rules={[{ required: true, message: 'Enter the payroll year' }]}
          >
            <InputNumber
              className="add-period-modal__number font-mono"
              min={2024}
              max={2035}
              precision={0}
            />
          </Form.Item>
        </div>

        <div className="add-period-modal__grid add-period-modal__grid--months">
          <Form.Item
            name="startMonth"
            label="Start Month"
            rules={[{ required: true, message: 'Select the start month' }]}
          >
            <Select options={monthOptions} />
          </Form.Item>
          <Form.Item
            name="endMonth"
            label="End Month"
            rules={[{ required: true, message: 'Select the end month' }]}
          >
            <Select options={monthOptions} />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  )
}

export default AddPayrollPeriodModal
