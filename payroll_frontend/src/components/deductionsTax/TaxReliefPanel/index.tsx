import { Button, Empty, Form, Input, InputNumber, Select, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import {
  TAX_RELIEF_DEFAULT_COUNTRY,
  TAX_RELIEF_PAGE_SIZE,
  TAX_YEAR,
} from '../../../constants'
import type {
  AssignTaxReliefInput,
  CreateTaxReliefCategoryInput,
  TaxReliefCategory,
  TaxReliefEmployeeOption,
} from '../../../interfaces'
import { formatCurrency } from '../../../utils'
import '../DeductionsTaxPanel.css'
import '../DeductionsTaxTable.css'

interface AddReliefCategoryCardProps {
  existingCodes: string[]
  onAdd: (input: CreateTaxReliefCategoryInput) => boolean
}

/** Form for defining a tax relief category. */
const AddReliefCategoryCard = ({ existingCodes, onAdd }: AddReliefCategoryCardProps) => {
  const [form] = Form.useForm<CreateTaxReliefCategoryInput>()

  const handleFinish = (values: CreateTaxReliefCategoryInput) => {
    const created = onAdd({
      name: values.name.trim(),
      code: values.code.trim().toUpperCase(),
      country: values.country.trim().toUpperCase(),
      maxAmount: values.maxAmount,
    })

    if (created) form.resetFields()
  }

  return (
    <section className="dt-card" aria-label="Add tax relief category">
      <h2 className="dt-card__title">Add Tax Relief Category</h2>

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        initialValues={{
          name: '',
          code: '',
          country: TAX_RELIEF_DEFAULT_COUNTRY,
          maxAmount: undefined,
        }}
      >
        <div className="dt-form">
          <Form.Item
            name="name"
            label="Category Name"
            rules={[{ required: true, message: 'Enter a category name' }]}
          >
            <Input placeholder="e.g. Disability Relief" />
          </Form.Item>

          <Form.Item
            name="code"
            label="Code"
            rules={[
              { required: true, message: 'Enter a category code' },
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
            <Input className="font-mono" placeholder="DIS-05" />
          </Form.Item>

          <Form.Item
            name="country"
            label="Country Code"
            rules={[{ required: true, message: 'Enter a country code' }]}
          >
            <Input className="font-mono" placeholder="GH" />
          </Form.Item>

          <Form.Item
            name="maxAmount"
            label="Max Amount (GHS)"
            rules={[{ required: true, message: 'Enter a maximum amount' }]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={0}
              step={0.01}
              precision={2}
              placeholder="2000.00"
            />
          </Form.Item>

          <div className="dt-form__actions">
            <Button type="primary" htmlType="submit">
              Add Category
            </Button>
          </div>
        </div>
      </Form>
    </section>
  )
}

interface AssignReliefCardProps {
  categories: TaxReliefCategory[]
  employees: TaxReliefEmployeeOption[]
  onAssign: (input: AssignTaxReliefInput) => boolean
}

/** Form for assigning a tax relief category to an employee. */
const AssignReliefCard = ({ categories, employees, onAssign }: AssignReliefCardProps) => {
  const [form] = Form.useForm<AssignTaxReliefInput>()

  const handleFinish = (values: AssignTaxReliefInput) => {
    const assigned = onAssign({
      employeeName: values.employeeName,
      categoryId: values.categoryId,
      annualAmount: values.annualAmount,
      year: values.year,
    })

    if (assigned) form.resetFields(['annualAmount'])
  }

  return (
    <section className="dt-card" aria-label="Assign tax relief to user">
      <h2 className="dt-card__title">Assign Tax Relief to User</h2>

      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        initialValues={{
          employeeName: employees[0]?.name,
          categoryId: categories[0]?.id,
          annualAmount: 1200,
          year: TAX_YEAR,
        }}
      >
        <div className="dt-form">
          <Form.Item
            name="employeeName"
            label="Employee"
            rules={[{ required: true, message: 'Select an employee' }]}
          >
            <Select
              placeholder="Select an employee"
              options={employees.map((employee) => ({
                value: employee.name,
                label: employee.name,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="categoryId"
            label="Relief Category"
            rules={[{ required: true, message: 'Select a relief category' }]}
          >
            <Select
              placeholder="Select a relief category"
              options={categories.map((category) => ({
                value: category.id,
                label: `${category.name} (${category.code})`,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="annualAmount"
            label="Annual Amount (GHS)"
            dependencies={['categoryId']}
            rules={[
              { required: true, message: 'Enter an annual amount' },
              ({ getFieldValue }) => ({
                validator: (_, value?: number) => {
                  const category = categories.find(
                    (item) => item.id === getFieldValue('categoryId'),
                  )
                  if (value === undefined || value === null || !category) {
                    return Promise.resolve()
                  }
                  return value <= category.maxAmount
                    ? Promise.resolve()
                    : Promise.reject(
                        new Error(
                          `Maximum is ${formatCurrency(category.maxAmount)}`,
                        ),
                      )
                },
              }),
            ]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={0}
              step={0.01}
              precision={2}
            />
          </Form.Item>

          <Form.Item
            name="year"
            label="Tax Year"
            rules={[{ required: true, message: 'Enter a tax year' }]}
          >
            <InputNumber
              className="dt-form__number font-mono"
              min={2024}
              max={2035}
              precision={0}
            />
          </Form.Item>

          <div className="dt-form__actions">
            <Button type="primary" htmlType="submit">
              Assign Relief
            </Button>
          </div>
        </div>
      </Form>
    </section>
  )
}

interface ReliefCategoriesTableProps {
  categories: TaxReliefCategory[]
  page: number
  onPageChange: (page: number) => void
}

/** Configured tax relief categories and their annual caps. */
const ReliefCategoriesTable = ({
  categories,
  page,
  onPageChange,
}: ReliefCategoriesTableProps) => {
  const totalPages = Math.max(1, Math.ceil(categories.length / TAX_RELIEF_PAGE_SIZE))

  const columns: TableColumnsType<TaxReliefCategory> = [
    {
      title: 'Relief Category',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <span className="dt-table__name">{name}</span>,
    },
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
      render: (code: string) => <span className="dt-table__code">{code}</span>,
    },
    {
      title: 'Country',
      dataIndex: 'country',
      key: 'country',
      render: (country: string) => <span className="dt-table__code">{country}</span>,
    },
    {
      title: 'Max Annual Amount',
      dataIndex: 'maxAmount',
      key: 'maxAmount',
      align: 'right',
      render: (amount: number) => (
        <span className="dt-table__amount">{formatCurrency(amount)}</span>
      ),
    },
  ]

  return (
    <section aria-label="Tax relief categories">
      <div className="dt-table-card">
        <Table<TaxReliefCategory>
          rowKey="id"
          columns={columns}
          dataSource={categories}
          scroll={{ x: 620 }}
          locale={{
            emptyText: (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No tax relief categories have been configured."
              />
            ),
          }}
          pagination={{
            current: page,
            pageSize: TAX_RELIEF_PAGE_SIZE,
            total: categories.length,
            showSizeChanger: false,
            showTotal: () => `Page ${page} of ${totalPages}`,
            onChange: onPageChange,
          }}
        />
      </div>
    </section>
  )
}

interface TaxReliefPanelProps {
  categories: TaxReliefCategory[]
  employees: TaxReliefEmployeeOption[]
  page: number
  onPageChange: (page: number) => void
  onAddCategory: (input: CreateTaxReliefCategoryInput) => boolean
  onAssignRelief: (input: AssignTaxReliefInput) => boolean
}

/** Tax relief tab: category setup, employee assignment, and the categories table. */
const TaxReliefPanel = ({
  categories,
  employees,
  page,
  onPageChange,
  onAddCategory,
  onAssignRelief,
}: TaxReliefPanelProps) => (
  <div className="dt-panel">
    <div className="dt-card-grid">
      <AddReliefCategoryCard
        existingCodes={categories.map((category) => category.code)}
        onAdd={onAddCategory}
      />
      <AssignReliefCard
        categories={categories}
        employees={employees}
        onAssign={onAssignRelief}
      />
    </div>

    <ReliefCategoriesTable
      categories={categories}
      page={page}
      onPageChange={onPageChange}
    />
  </div>
)

export default TaxReliefPanel
