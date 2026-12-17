import { useEffect, useRef, useState } from 'react'
import { Button, Empty, InputNumber, Table } from 'antd'
import type { TableColumnsType } from 'antd'
import type { SalaryGradeConfig, SalaryNotchConfig } from '../../../interfaces'
import './NotchValuesTable.css'

interface NotchValuesTableProps {
  grade: SalaryGradeConfig
  onUpdate: (notchName: string, value: number) => boolean
}

/** Editable table of notch values for the selected grade. */
const NotchValuesTable = ({ grade, onUpdate }: NotchValuesTableProps) => {
  const [draftValues, setDraftValues] = useState<Record<string, number | null>>({})
  const [savedNotch, setSavedNotch] = useState<string | null>(null)
  const savedTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (savedTimer.current) clearTimeout(savedTimer.current)
    },
    [],
  )

  const handleUpdate = (notch: SalaryNotchConfig) => {
    const value = draftValues[notch.name] ?? notch.value
    if (!onUpdate(notch.name, value)) return

    setSavedNotch(notch.name)
    if (savedTimer.current) clearTimeout(savedTimer.current)
    savedTimer.current = setTimeout(() => setSavedNotch(null), 1200)
  }

  const columns: TableColumnsType<SalaryNotchConfig> = [
    {
      title: 'Notch',
      key: 'notch',
      render: (_, notch) => (
        <span className="notch-table__notch">
          {grade.code} · {notch.name}
        </span>
      ),
    },
    {
      title: 'Monthly Basic Value (GHS)',
      key: 'value',
      render: (_, notch) => (
        <InputNumber
          className="notch-table__input font-mono"
          value={draftValues[notch.name] ?? notch.value}
          onChange={(value) =>
            setDraftValues((current) => ({ ...current, [notch.name]: value }))
          }
          min={0}
          step={0.01}
          precision={2}
          aria-label={`Salary value for ${notch.name}`}
        />
      ),
    },
    {
      title: 'Action',
      key: 'action',
      align: 'right',
      width: 120,
      render: (_, notch) => (
        <Button
          className={`notch-table__update${savedNotch === notch.name ? ' notch-table__update--saved' : ''}`}
          onClick={() => handleUpdate(notch)}
        >
          {savedNotch === notch.name ? 'Saved' : 'Update'}
        </Button>
      ),
    },
  ]

  return (
    <div className="notch-table-card">
      <Table<SalaryNotchConfig>
        rowKey="name"
        columns={columns}
        dataSource={grade.notches}
        pagination={false}
        scroll={{ x: 520 }}
        locale={{
          emptyText: (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={`No notches configured for ${grade.code} yet.`}
            />
          ),
        }}
      />
    </div>
  )
}

export default NotchValuesTable
