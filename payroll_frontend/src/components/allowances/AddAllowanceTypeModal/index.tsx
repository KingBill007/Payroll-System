import { Button, Form, Input, InputNumber, Modal, Select } from 'antd'
import {
  ALLOWANCE_DEFAULT_DURATION,
  ALLOWANCE_DEFAULT_MAX,
  ALLOWANCE_DEFAULT_MIN,
  ALLOWANCE_METHOD_OPTIONS,
} from '../../../constants'
import type { CreateAllowanceTypeInput } from '../../../interfaces'
import './AddAllowanceTypeModal.css'

interface AddAllowanceTypeModalProps {
  open: boolean
  existingCodes: string[]
  onClose: () => void
  onCreate: (input: CreateAllowanceTypeInput) => void
}

/** Modal form for defining a reusable allowance type. */
const AddAllowanceTypeModal = ({
  open,
  existingCodes,
  onClose,
  onCreate,
}: AddAllowanceTypeModalProps) => {
  const [form] = Form.useForm<CreateAllowanceTypeInput>()

  const handleClose = () => {
    form.resetFields()
    onClose()
  }

  const handleFinish = (values: CreateAllowanceTypeInput) => {
    onCreate({
      name: values.name.trim(),
      code: values.code.trim().toUpperCase(),
      method: values.method,
      durationMonths: values.durationMonths,
      minAmount: values.minAmount,
      maxAmount: values.maxAmount,
    })
    form.resetFields()
  }

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      width={580}
      className="payroll-modal"
      title={
        <div className="add-allowance-modal__heading">
          <span className="add-allowance-modal__title">Add Allowance Type</span>
          <span className="add-allowance-modal__subtitle">
            Define calculation method, duration, and min/max bounds.
          </span>
        </div>
      }
      footer={
        <div className="add-allowance-modal__footer">
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="primary" onClick={() => form.submit()}>
            Save Allowance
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
          code: '',
          method: 'Fixed',
          durationMonths: ALLOWANCE_DEFAULT_DURATION,
          minAmount: ALLOWANCE_DEFAULT_MIN,
          maxAmount: ALLOWANCE_DEFAULT_MAX,
        }}
      >
        <div className="add-allowance-modal__grid add-allowance-modal__grid--identity">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Enter an allowance name' }]}
          >
            <Input placeholder="e.g. Responsibility Allowance" />
          </Form.Item>
          <Form.Item
            name="code"
            label="Code"
            rules={[
              { required: true, message: 'Enter an allowance code' },
              {
                validator: (_, value?: string) => {
                  const code = value?.trim().toUpperCase()
                  if (code && existingCodes.includes(code)) {
                    return Promise.reject(new Error('This code already exists'))
                  }
                  return Promise.resolve()
                },
              },
            ]}
          >
            <Input className="font-mono" placeholder="RSP" />
          </Form.Item>
        </div>

        <div className="add-allowance-modal__grid add-allowance-modal__grid--rules">
          <Form.Item
            name="method"
            label="Calculation Method"
            rules={[{ required: true, message: 'Select a calculation method' }]}
          >
            <Select options={ALLOWANCE_METHOD_OPTIONS} />
          </Form.Item>
          <Form.Item
            name="durationMonths"
            label="Duration (Months)"
            rules={[{ required: true, message: 'Enter a duration' }]}
          >
            <InputNumber
              className="add-allowance-modal__number font-mono"
              min={1}
              max={60}
              precision={0}
            />
          </Form.Item>
        </div>

        <div className="add-allowance-modal__grid add-allowance-modal__grid--bounds">
          <Form.Item
            name="minAmount"
            label="Min Amount (GHS)"
            rules={[{ required: true, message: 'Enter a minimum amount' }]}
          >
            <InputNumber
              className="add-allowance-modal__number font-mono"
              min={0}
              step={0.01}
              precision={2}
            />
          </Form.Item>
          <Form.Item
            name="maxAmount"
            label="Max Amount (GHS)"
            dependencies={['minAmount']}
            rules={[
              { required: true, message: 'Enter a maximum amount' },
              ({ getFieldValue }) => ({
                validator: (_, value?: number) => {
                  const min = getFieldValue('minAmount') as number | undefined
                  if (value === undefined || value === null || min === undefined || min === null) {
                    return Promise.resolve()
                  }
                  return value >= min
                    ? Promise.resolve()
                    : Promise.reject(new Error('Max must be at least the minimum'))
                },
              }),
            ]}
          >
            <InputNumber
              className="add-allowance-modal__number font-mono"
              min={0}
              step={0.01}
              precision={2}
            />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  )
}

export default AddAllowanceTypeModal
