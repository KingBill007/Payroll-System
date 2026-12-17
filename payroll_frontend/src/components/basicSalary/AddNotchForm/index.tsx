import { Button, Form, Input, InputNumber } from 'antd'
import type { CreateSalaryNotchInput } from '../../../interfaces'
import './AddNotchForm.css'

interface AddNotchFormProps {
  existingNotches: string[]
  onAdd: (input: CreateSalaryNotchInput) => void
}

/** Inline form for adding a notch and its monthly basic salary to a grade. */
const AddNotchForm = ({ existingNotches, onAdd }: AddNotchFormProps) => {
  const [form] = Form.useForm<CreateSalaryNotchInput>()

  const handleFinish = (values: CreateSalaryNotchInput) => {
    onAdd({
      name: values.name.trim().toUpperCase(),
      value: values.value,
    })
    form.resetFields()
  }

  return (
    <Form
      form={form}
      layout="vertical"
      requiredMark={false}
      onFinish={handleFinish}
      className="add-notch-form"
    >
      <Form.Item
        name="name"
        label="Notch Name"
        rules={[
          { required: true, message: 'Enter a notch name' },
          {
            validator: (_, value?: string) => {
              const name = value?.trim().toUpperCase()
              if (name && existingNotches.includes(name)) {
                return Promise.reject(new Error('This notch already exists'))
              }
              return Promise.resolve()
            },
          },
        ]}
      >
        <Input className="font-mono" placeholder="e.g. N5" />
      </Form.Item>

      <Form.Item
        name="value"
        label="Basic Salary (GHS)"
        rules={[{ required: true, message: 'Enter the monthly basic salary' }]}
      >
        <InputNumber
          className="add-notch-form__number font-mono"
          min={0}
          step={0.01}
          precision={2}
          placeholder="8000.00"
        />
      </Form.Item>

      <Button type="primary" htmlType="submit" className="add-notch-form__submit">
        Add Notch
      </Button>
    </Form>
  )
}

export default AddNotchForm
