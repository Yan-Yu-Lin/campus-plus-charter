import { useState } from "react";

const charterData = {
  title: "Campus+",
  subtitle: "北科校園生活整合 App 建置專案",
  sections: [
    {
      id: "purpose",
      icon: "◎",
      title: "專案目的",
      content:
        "目前本校學生查詢課表、成績、作業繳交期限等資訊，需分別登入多個校務系統（如學生資訊系統、e-Portfolio、Moodle 等），操作繁瑣且介面不友善，尤其在行動裝置上體驗極差。本專案旨在開發一款跨平台行動應用程式，整合校園常用資訊於單一入口，提升學生日常校務資訊取得效率。",
    },
    {
      id: "objectives",
      icon: "◈",
      title: "專案目標",
      items: [
        "開發一款支援 Android 與 iOS 雙平台之行動應用程式",
        "整合課表查詢、成績查詢、作業與考試提醒等核心校務功能",
        "於六個月內完成開發、測試並上架至 Google Play 及 App Store",
        "上線後一個月內達成 1,000 名以上活躍使用者",
      ],
    },
    {
      id: "scope",
      icon: "◇",
      title: "專案範圍",
      subsections: [
        {
          subtitle: "包含範圍 In Scope",
          items: [
            "學生帳號登入（整合校務系統 SSO）",
            "個人課表查詢與行事曆同步",
            "學期成績查詢",
            "作業繳交期限與考試日期提醒（推播通知）",
            "校園公告與最新消息推送",
            "空教室查詢",
            "個人化設定（主題色彩、通知偏好）",
          ],
        },
        {
          subtitle: "排除範圍 Out of Scope",
          items: [
            "線上選課功能",
            "學費繳納與財務相關功能",
            "社群互動功能（聊天室、論壇）",
            "教師端管理介面",
            "校外實習與就業媒合",
          ],
        },
      ],
    },
    {
      id: "pm",
      icon: "◆",
      title: "專案經理指派與授權",
      table: {
        headers: ["項目", "內容"],
        rows: [
          ["專案經理", "___________（資訊工程系 / 資訊管理系指派）"],
          ["授權範圍", "NT$30,000 以內之軟體工具與服務採購決策；專案團隊內部任務分配與時程調整；與校務系統管理單位之技術協調"],
          ["上報事項", "預算超支、時程延遲超過兩週、校務系統 API 取得受阻"],
        ],
      },
    },
    {
      id: "stakeholders",
      icon: "◎",
      title: "利害關係人",
      table: {
        headers: ["角色", "人員 / 單位", "關注重點"],
        rows: [
          ["專案贊助人", "教務處 / 學務處", "專案效益、資安合規、預算控管"],
          ["最終使用者", "全校學生（約 10,000 人）", "操作便利性、資訊即時性"],
          ["校務系統管理", "電子計算機中心", "API 穩定性、資料安全"],
          ["專案團隊", "Flutter 工程師 ×2、UI/UX 設計師 ×1、後端工程師 ×1、測試 ×1", "明確需求、合理時程"],
        ],
      },
    },
    {
      id: "budget",
      icon: "◈",
      title: "預算概估",
      table: {
        headers: ["項目", "金額（NT$）"],
        rows: [
          ["Apple 開發者帳號（年費）", "3,300"],
          ["Google Play 開發者帳號", "800"],
          ["雲端伺服器與 API 服務（6 個月）", "30,000"],
          ["UI/UX 設計工具授權", "10,000"],
          ["測試設備（行動裝置租借）", "15,000"],
          ["雜支與推廣費用", "20,900"],
          ["合計", "80,000"],
        ],
      },
    },
    {
      id: "timeline",
      icon: "◇",
      title: "高階時程與里程碑",
      timeline: [
        { phase: "需求分析與規劃", time: "第 1 個月", deliverable: "需求規格書、使用者故事、系統架構設計文件" },
        { phase: "UI/UX 設計", time: "第 2 個月", deliverable: "Wireframe、UI 設計稿、互動原型" },
        { phase: "核心功能開發", time: "第 3–4 個月", deliverable: "登入模組、課表查詢、成績查詢功能完成" },
        { phase: "進階功能與整合", time: "第 5 個月", deliverable: "推播通知、空教室查詢、個人化設定" },
        { phase: "測試與上線", time: "第 6 個月", deliverable: "測試報告、Bug 修復、雙平台上架" },
      ],
    },
    {
      id: "tech",
      icon: "◆",
      title: "技術方案概述",
      table: {
        headers: ["項目", "選用技術"],
        rows: [
          ["前端框架", "Flutter（Dart）"],
          ["狀態管理", "Riverpod"],
          ["本地儲存", "Hive"],
          ["後端 API", "串接校務系統既有 API 或自建中繼層"],
          ["CI/CD", "GitHub Actions"],
          ["版本控制", "Git（GitHub，Trunk-Based Development）"],
        ],
      },
    },
    {
      id: "risks",
      icon: "◎",
      title: "主要風險與對策",
      table: {
        headers: ["風險", "影響", "對策"],
        rows: [
          ["校務系統未提供公開 API", "高", "提前與電算中心協商，必要時自建爬蟲中繼層"],
          ["Flutter 跨平台相容性問題", "中", "開發初期雙平台同步測試，CI 自動化"],
          ["學生個資安全疑慮", "高", "敏感資料加密傳輸儲存，通過資安審查"],
          ["團隊成員受課業影響", "中", "敏捷開發、每週站立會議、預留緩衝"],
          ["使用者採用率不如預期", "中", "社群宣傳、新生說明會推廣、早期回饋迭代"],
        ],
      },
    },
    {
      id: "success",
      icon: "◈",
      title: "成功標準",
      items: [
        "App 於六個月內完成開發並上架至 Google Play 及 App Store",
        "上線後一個月內活躍使用者達 1,000 人以上",
        "課表與成績查詢回應時間小於 3 秒",
        "App Store / Google Play 評分達 4.0 以上",
        "專案總支出未超出核定預算 NT$80,000",
        "無重大資安事件發生",
      ],
    },
  ],
};

const accentColor = "#1a6b4a";
const accentLight = "#e8f5ee";
const warmGray = "#f7f5f2";
const borderColor = "#e2ddd7";
const textPrimary = "#1c1917";
const textSecondary = "#57534e";

export default function ProjectCharter() {
  const [closedSections, setClosedSections] = useState(new Set());

  return (
    <div
      style={{
        fontFamily: "'Noto Serif TC', 'Georgia', serif",
        background: warmGray,
        color: textPrimary,
        minHeight: "100vh",
        padding: "0",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #fefefe 0%, #f0ede8 100%)",
          borderBottom: `3px solid ${accentColor}`,
          padding: "48px 40px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: `linear-gradient(90deg, ${accentColor}, #2d9b6e, ${accentColor})`,
          }}
        />
        <div
          style={{
            fontSize: "11px",
            letterSpacing: "6px",
            textTransform: "uppercase",
            color: textSecondary,
            marginBottom: "20px",
            fontFamily: "'Noto Sans TC', sans-serif",
          }}
        >
          Project Charter
        </div>
        <h1
          style={{
            fontSize: "42px",
            fontWeight: 700,
            margin: "0 0 8px",
            color: accentColor,
            letterSpacing: "4px",
          }}
        >
          {charterData.title}
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: textSecondary,
            margin: "0 0 24px",
            fontWeight: 400,
          }}
        >
          {charterData.subtitle}
        </p>
        <div
          style={{
            display: "inline-block",
            border: `1px solid ${borderColor}`,
            borderRadius: "4px",
            padding: "8px 24px",
            fontSize: "12px",
            color: textSecondary,
            fontFamily: "'Noto Sans TC', sans-serif",
            background: "rgba(255,255,255,0.6)",
          }}
        >
          專案章程 ─ 正式文件
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 24px 80px" }}>
        {charterData.sections.map((section, idx) => (
          <div
            key={section.id}
            style={{
              marginBottom: "36px",
              background: "#ffffff",
              borderRadius: "6px",
              border: `1px solid ${borderColor}`,
              overflow: "hidden",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              transition: "box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)";
            }}
          >
            {/* Section Header */}
            <div
              onClick={() => {
                setClosedSections(prev => {
                  const next = new Set(prev);
                  if (next.has(section.id)) {
                    next.delete(section.id);
                  } else {
                    next.add(section.id);
                  }
                  return next;
                });
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "20px 24px",
                cursor: "pointer",
                borderBottom: `1px solid ${borderColor}`,
                background: !closedSections.has(section.id) ? accentLight : "transparent",
                transition: "background 0.2s ease",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  color: accentColor,
                  fontFamily: "'Noto Sans TC', sans-serif",
                  fontWeight: 600,
                  minWidth: "28px",
                }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span style={{ color: accentColor, fontSize: "18px" }}>{section.icon}</span>
              <h2
                style={{
                  margin: 0,
                  fontSize: "18px",
                  fontWeight: 600,
                  flex: 1,
                }}
              >
                {section.title}
              </h2>
              <span
                style={{
                  fontSize: "18px",
                  color: textSecondary,
                  transform: closedSections.has(section.id) ? "rotate(0)" : "rotate(45deg)",
                  transition: "transform 0.2s ease",
                }}
              >
                +
              </span>
            </div>

            {/* Section Content - always visible, collapsible for interactivity */}
            <div
              style={{
                maxHeight: closedSections.has(section.id) ? "0px" : "2000px",
                opacity: closedSections.has(section.id) ? 0 : 1,
                overflow: "hidden",
                transition: "max-height 0.4s ease, opacity 0.3s ease",
                padding: closedSections.has(section.id) ? "0 24px" : "24px",
              }}
            >
              {/* Plain content */}
              {section.content && (
                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: 1.85,
                    color: textSecondary,
                    margin: 0,
                  }}
                >
                  {section.content}
                </p>
              )}

              {/* Items list */}
              {section.items && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {section.items.map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "12px",
                        alignItems: "flex-start",
                        fontSize: "15px",
                        lineHeight: 1.7,
                        color: textSecondary,
                      }}
                    >
                      <span
                        style={{
                          color: accentColor,
                          fontWeight: 700,
                          fontSize: "12px",
                          marginTop: "5px",
                          fontFamily: "'Noto Sans TC', sans-serif",
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Subsections */}
              {section.subsections &&
                section.subsections.map((sub, si) => (
                  <div key={si} style={{ marginBottom: si < section.subsections.length - 1 ? "24px" : 0 }}>
                    <h3
                      style={{
                        fontSize: "13px",
                        letterSpacing: "2px",
                        textTransform: "uppercase",
                        color: accentColor,
                        marginBottom: "12px",
                        fontFamily: "'Noto Sans TC', sans-serif",
                        fontWeight: 600,
                        borderBottom: `1px solid ${accentLight}`,
                        paddingBottom: "8px",
                      }}
                    >
                      {sub.subtitle}
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {sub.items.map((item, i) => (
                        <div
                          key={i}
                          style={{
                            fontSize: "14px",
                            lineHeight: 1.7,
                            color: textSecondary,
                            paddingLeft: "16px",
                            position: "relative",
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              left: 0,
                              color: si === 0 ? accentColor : "#b0a898",
                              fontSize: "8px",
                              top: "7px",
                            }}
                          >
                            {si === 0 ? "●" : "○"}
                          </span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

              {/* Table */}
              {section.table && (
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "14px",
                    }}
                  >
                    <thead>
                      <tr>
                        {section.table.headers.map((h, i) => (
                          <th
                            key={i}
                            style={{
                              textAlign: "left",
                              padding: "10px 14px",
                              borderBottom: `2px solid ${accentColor}`,
                              color: accentColor,
                              fontWeight: 600,
                              fontSize: "12px",
                              letterSpacing: "1px",
                              fontFamily: "'Noto Sans TC', sans-serif",
                            }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, ri) => {
                        const isLast = ri === section.table.rows.length - 1;
                        const isTotalRow =
                          section.id === "budget" && isLast;
                        return (
                          <tr
                            key={ri}
                            style={{
                              background: isTotalRow
                                ? accentLight
                                : ri % 2 === 0
                                ? "transparent"
                                : "#fafaf8",
                            }}
                          >
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                style={{
                                  padding: "10px 14px",
                                  borderBottom: `1px solid ${borderColor}`,
                                  color: isTotalRow ? accentColor : textSecondary,
                                  fontWeight: isTotalRow ? 700 : 400,
                                  lineHeight: 1.6,
                                }}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Timeline */}
              {section.timeline && (
                <div style={{ position: "relative", paddingLeft: "28px" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: "8px",
                      top: "8px",
                      bottom: "8px",
                      width: "2px",
                      background: `linear-gradient(to bottom, ${accentColor}, #c8e0d4)`,
                    }}
                  />
                  {section.timeline.map((t, i) => (
                    <div
                      key={i}
                      style={{
                        marginBottom: i < section.timeline.length - 1 ? "24px" : 0,
                        position: "relative",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          left: "-24px",
                          top: "4px",
                          width: "12px",
                          height: "12px",
                          borderRadius: "50%",
                          background: "#fff",
                          border: `2px solid ${accentColor}`,
                        }}
                      />
                      <div
                        style={{
                          fontSize: "11px",
                          color: accentColor,
                          fontWeight: 600,
                          fontFamily: "'Noto Sans TC', sans-serif",
                          letterSpacing: "1px",
                          marginBottom: "4px",
                        }}
                      >
                        {t.time}
                      </div>
                      <div style={{ fontSize: "15px", fontWeight: 600, marginBottom: "4px" }}>
                        {t.phase}
                      </div>
                      <div style={{ fontSize: "13px", color: textSecondary, lineHeight: 1.6 }}>
                        {t.deliverable}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Signature Block */}
        <div
          style={{
            marginTop: "48px",
            background: "#ffffff",
            border: `1px solid ${borderColor}`,
            borderRadius: "6px",
            padding: "32px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          }}
        >
          <h2
            style={{
              fontSize: "16px",
              fontWeight: 600,
              marginBottom: "28px",
              color: accentColor,
              letterSpacing: "2px",
            }}
          >
            核准簽署
          </h2>
          {["專案贊助人（Sponsor）", "專案經理"].map((role, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                padding: "20px 0",
                borderBottom: i === 0 ? `1px solid ${borderColor}` : "none",
              }}
            >
              <div>
                <div style={{ fontSize: "12px", color: textSecondary, marginBottom: "4px", fontFamily: "'Noto Sans TC', sans-serif" }}>
                  {role}
                </div>
                <div
                  style={{
                    width: "200px",
                    borderBottom: `1px solid ${textSecondary}`,
                    height: "24px",
                  }}
                />
              </div>
              <div>
                <div style={{ fontSize: "12px", color: textSecondary, marginBottom: "4px", fontFamily: "'Noto Sans TC', sans-serif" }}>
                  日期
                </div>
                <div
                  style={{
                    width: "140px",
                    borderBottom: `1px solid ${textSecondary}`,
                    height: "24px",
                  }}
                />
              </div>
            </div>
          ))}
          <p
            style={{
              marginTop: "24px",
              fontSize: "12px",
              color: "#a8a098",
              fontStyle: "italic",
              lineHeight: 1.6,
            }}
          >
            本章程經專案贊助人簽核後正式生效，即授權專案經理啟動專案並調度所需資源。
          </p>
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
            fontSize: "11px",
            color: "#c0b8ae",
            letterSpacing: "2px",
            fontFamily: "'Noto Sans TC', sans-serif",
          }}
        >
          TAIPEI TECH ─ CAMPUS+ PROJECT CHARTER
        </div>
      </div>
    </div>
  );
}
