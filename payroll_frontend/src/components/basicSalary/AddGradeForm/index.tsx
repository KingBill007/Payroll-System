import { Button, Form, Input } from 'antd'
import type { CreateSalaryGradeInput } from '../../../interfaces'
import './AddGradeForm.css'

interface AddGradeFormProps {
  existingCodes: string[]
  onAdd: (input: CreateSalaryGradeInput) => void
}

/** Card for creating a new salary grade before adding its notches. */
const AddGradeForm = ({ existingCodes, onAdd }: AddGradeFormProps) => {
  const [form] = Form.useForm<CreateSalaryGradeInput>()

  const handleFinish = (values: CreateSalaryGradeInput) => {
    onAdd({
      code: values.code.trim().toUpperCase(),
      title: values.title.trim(),
    })
    form.resetFields()
  }

  return (
    <section className="salary-card add-grade-card" aria-label="Set new grade">
      <div>
        <h2 className="salary-card__title">Set New Grade</h2>
        <p className="salary-card__subtitle">Create a pay grade before adding salary notches.</p>
      </div>

      <Form form={form} layout="vertical" requiredMark={false} onFinish={handleFinish}>
        <div className="add-grade-form">
          <Form.Item
            name="code"
            label="Grade Code"
            rules={[
              { required: true, message: 'Enter a grade code' },
              {
                validator: (_, value?: string) => {
                  const code = value?.trim().toUpperCase()
                  if (code && existingCodes.includes(code)) {
                    return Promise.reject(new Error('This grade code already exists'))
                  }
                  return Promise.resolve()
                },
              },
            ]}
          >
            <Input className="font-mono" placeholder="e.g. G7" />
          </Form.Item>

          <Form.Item
            name="title"
            label="Grade Title"
            rules={[{ required: true, message: 'Enter a grade title' }]}
          >
            <Input placeholder="e.g. Executive" />
          </Form.Item>

          <Button type="primary" htmlType="submit" className="add-grade-form__submit">
            Add Grade
          </Button>
        </div>
      </Form>
    </section>
  )
}

export default AddGradeForm
