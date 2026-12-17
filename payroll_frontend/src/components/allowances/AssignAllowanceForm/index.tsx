import { Button, Form, InputNumber, Select } from 'antd'
import { GRADE_TITLED_OPTIONS, NOTCH_OPTIONS } from '../../../constants'
import type { AllowanceType, CreateAllowanceAssignmentInput } from '../../../interfaces'
import { formatAllowanceLabel } from '../../../utils'
import './AssignAllowanceForm.css'

interface AssignAllowanceFormProps {
  allowanceTypes: AllowanceType[]
  onAssign: (input: CreateAllowanceAssignmentInput) => void
}

/** Form for assigning a configured allowance type to a grade and notch. */
const AssignAllowanceForm = ({ allowanceTypes, onAssign }: AssignAllowanceFormProps) => {
  const [form] = Form.useForm<CreateAllowanceAssignmentInput>()

  const handleFinish = (values: CreateAllowanceAssignmentInput) => {
    onAssign({
      grade: values.grade,
      notch: values.notch,
      allowanceTypeId: values.allowanceTypeId,
      amount: values.amount,
    })
    form.resetFields(['amount'])
  }

  return (
    <section className="assign-allowance-card" aria-label="Assign allowance to grade">
      <h2 className="assign-allowance-card__title">Assign Allowance to Grade</h2>

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        className="assign-allowance-form"
        initialValues={{
          grade: 'G4',
          notch: 'N2',
          allowanceTypeId: allowanceTypes[0]?.id,
        }}
      >
        <Form.Item
          name="grade"
          label="Grade"
          rules={[{ required: true, message: 'Select a grade' }]}
        >
          <Select options={GRADE_TITLED_OPTIONS} />
        </Form.Item>

        <Form.Item
          name="notch"
          label="Salary Notch"
          rules={[{ required: true, message: 'Select a salary notch' }]}
        >
          <Select options={NOTCH_OPTIONS} />
        </Form.Item>

        <Form.Item
          name="allowanceTypeId"
          label="Allowance Type"
          rules={[{ required: true, message: 'Select an allowance type' }]}
        >
          <Select
            options={allowanceTypes.map((type) => ({
              value: type.id,
              label: formatAllowanceLabel(type),
            }))}
          />
        </Form.Item>

        <Form.Item
          name="amount"
          label="Amount (GHS)"
          rules={[{ required: true, message: 'Enter an amount' }]}
        >
          <InputNumber
            className="assign-allowance-form__number font-mono"
            min={0}
            step={0.01}
            precision={2}
            placeholder="450.00"
          />
        </Form.Item>

        <Button type="primary" htmlType="submit" className="assign-allowance-form__submit">
          Assign
        </Button>
      </Form>
    </section>
  )
}

export default AssignAllowanceForm
