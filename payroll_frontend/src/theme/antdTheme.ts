import type { ThemeConfig } from 'antd'

/**
 * Single source of truth for Ant Design tokens.
 * Colours mirror the design tokens declared in `src/styles/global.css`.
 */
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: '#004532',
    colorPrimaryHover: '#065f46',
    colorSuccess: '#15803d',
    colorWarning: '#b45309',
    colorError: '#ba1a1a',
    colorText: '#181c1a',
    colorTextSecondary: '#3f4944',
    colorBgLayout: '#f7faf6',
    colorBgContainer: '#ffffff',
    colorBorder: '#bec9c2',
    colorBorderSecondary: '#e1e3df',
    borderRadius: 8,
    fontFamily: "'Instrument Sans', sans-serif",
    fontSize: 14,
  },
  components: {
    Layout: {
      bodyBg: '#f7faf6',
      siderBg: '#ffffff',
      headerBg: '#ffffff',
      footerBg: '#ffffff',
    },
    Menu: {
      itemBg: 'transparent',
      itemSelectedBg: '#004532',
      itemSelectedColor: '#ffffff',
      itemHoverBg: '#f1f4f0',
      itemHoverColor: '#181c1a',
      itemHeight: 42,
      itemBorderRadius: 8,
      itemMarginBlock: 2,
      iconSize: 18,
      fontSize: 14,
    },
    Table: {
      headerBg: '#f1f4f0',
      headerColor: '#3f4944',
      rowHoverBg: '#f7faf6',
      borderColor: '#bec9c2',
      cellPaddingBlock: 12,
      cellPaddingInline: 12,
    },
    Button: {
      controlHeight: 38,
      fontWeight: 500,
      primaryShadow: 'none',
    },
    Input: {
      controlHeight: 38,
    },
    Select: {
      controlHeight: 38,
    },
    Modal: {
      titleFontSize: 18,
    },
  },
}
