# Hướng Dẫn Gắn Ảnh — Trang Chủ Hưng Việt (`HungVietCorporate`)

Tài liệu này liệt kê **toàn bộ 12 hình ảnh** đã xuất riêng trên canvas (tên tiếng Anh, kích thước tối thiểu `1600×1200px`) cùng vị trí gắn tương ứng trên trang **Trang Chủ Doanh Nghiệp** (cả bản Desktop và Mobile) để đội ngũ thiết kế hoặc lập trình viên dễ dàng thay thế và bàn giao.

---

## Bảng Ánh Xạ Vị Trí Gắn Ảnh

| STT | Tên File Ảnh (Tiếng Anh) | Kích Thước | Khu Vực (Section) | Vị Trí Cụ Thể Trên Trang |
|:---:|---|---|---|---|
| **01** | `hungviet_hero_robotic_welding_arm.jpg` | `2150×1200` | **1. Hero Banner** (Đầu trang) | Ảnh nền toàn khung phía sau tiêu đề *"KIẾN TẠO GIÁ TRỊ TỪ CÔNG NGHỆ CHẾ TẠO."* |
| **02** | `hungviet_about_cnc_factory_hall.jpg` | `1600×1200` | **2. Về Hưng Việt** (Slide 01) | Ảnh khung trình chiếu khi chọn thẻ số **01 — 140+ Dự án tiêu biểu** |
| **03** | `hungviet_about_5axis_cnc_machining.jpg` | `1600×1200` | **2. Về Hưng Việt** (Slide 02) | Ảnh khung trình chiếu khi chọn thẻ số **02 — 98.5% Tỷ lệ đạt chuẩn** |
| **04** | `hungviet_about_automated_robot_line.jpg` | `1600×1200` | **2. Về Hưng Việt** (Slide 03) | Ảnh khung trình chiếu khi chọn thẻ số **03 — 48 Đối tác lớn** |
| **05** | `hungviet_about_cmm_quality_team.jpg` | `1600×1200` | **2. Về Hưng Việt** (Slide 04) | Ảnh khung trình chiếu khi chọn thẻ số **04 — 15+ Năm phát triển** |
| **06** | `hungviet_capabilities_cnc_precision_sparks.jpg` | `2150×1200` | **3. Năng Lực Sản Xuất** | Ảnh khung lớn bên trái (Desktop) / phía trên (Mobile) cạnh 4 hạng mục *CNC, Robotics, Smart Manufacturing, Custom Fabrication* |
| **07** | `hungviet_products_exploded_gearbox_3d.jpg` | `2150×1200` | **4. Sản Phẩm & Cấu Tạo Chi Tiết** | Hình mô phỏng 3D hộp số tách lớp (*Exploded Gearbox*) ở giữa/bên phải kèm 4 thông số kỹ thuật bên dưới |
| **08** | `hungviet_material_anodized_black_aluminum.jpg` | `2150×1200` | **5. Vật Liệu Chế Tạo** (Tab 01) | Ảnh thẻ hiển thị khi chọn **01 // AL-6061 — Nhôm Anodize Đen** |
| **09** | `hungviet_material_brushed_stainless_steel_304.jpg` | `2150×1200` | **5. Vật Liệu Chế Tạo** (Tab 02) | Ảnh thẻ hiển thị khi chọn **02 // SUS304 — Inox 304 Xước Mờ** |
| **10** | `hungviet_material_nickel_plated_steel.jpg` | `2150×1200` | **5. Vật Liệu Chế Tạo** (Tab 03) | Ảnh thẻ hiển thị khi chọn **03 // S45C-NI — Thép Mạ Niken** |
| **11** | `hungviet_material_machined_brass_c36000.jpg` | `2150×1200` | **5. Vật Liệu Chế Tạo** (Tab 04) | Ảnh thẻ hiển thị khi chọn **04 // C36000 — Đồng Thau** |
| **12** | `hungviet_factory_exterior_campus.jpg` | `2133×1200` | **7. CTA Banner** (Cuối trang) | Ảnh toàn cảnh nhà máy Hưng Việt đặt bên phải/dưới khối *"LET'S ENGINEER WHAT'S NEXT."* |

---

## Lưu Ý Khi Gắn & Thay Ảnh Thực Tế

1. **Giữ đúng tên file khi thay thế nhanh:** Nếu muốn thay ảnh chụp thực tế mới mà không sửa code HTML, chỉ cần xuất ảnh mới với **kích thước tối thiểu `1600×1200px`** và đặt trùng tên file tương ứng trong bảng trên.
2. **Canh khung & chống méo hình:**
   - Các ảnh số **01, 06, 07, 12** ưu tiên khung ngang rộng (`16:9` hoặc `4:3`), chủ thể chính nên nằm ở vùng trung tâm.
   - Các ảnh **02 → 05** (slide Về Hưng Việt) dùng tỉ lệ `4:3` (`1600×1200px`), tránh để chi tiết quan trọng sát mép vì khung hiển thị dùng `object-cover`.
   - Các ảnh vật liệu **08 → 11** có phần chữ chú thích đè ở góc dưới bên trái, nên chọn ảnh có vùng tối hoặc độ tương phản tốt ở cạnh dưới.
3. **Định dạng khuyên dùng:** Xuất chuẩn `.jpg` (chất lượng 90–95%) để giữ độ sắc nét chi tiết cơ khí mà vẫn đảm bảo tốc độ tải trang nhanh trên cả desktop lẫn di động.

---

# Phần II: Trang Giới Thiệu & Lịch Sử Phát Triển (`HungVietAbout`)

Tất cả **27 hình ảnh** riêng của trang Giới Thiệu đã được xuất thành lưới ảnh độc lập trên canvas (bên phải lưới ảnh Trang Chủ) với tên tiếng Anh và kích thước tối thiểu `1600×1200px` trở lên.

## 1. Khu Vực Hero & Giải Thưởng (Đầu Trang)

| STT | Tên File Ảnh (Tiếng Anh) | Kích Thước | Vị Trí Cụ Thể Trên Trang |
|:---:|---|---|---|
| **01** | `hungviet_about_hq_front_building.jpg` | `1600×1200` | **Hero Banner:** Ảnh nền mờ & ảnh chính mặt tiền trụ sở Hưng Việt bên phải |
| **02** | `hungviet_about_award_ceremony.jpg` | `1600×1200` | **Hero — Cụm Giải Thưởng (Ảnh 1/3):** Khoảnh khắc nhận cúp & bằng khen |
| **03** | `hungviet_about_iso_certificates.jpg` | `1600×1200` | **Hero — Cụm Giải Thưởng (Ảnh 2/3):** Bảng chứng nhận ISO & chất lượng |
| **04** | `hungviet_about_industry_trophies.jpg` | `1600×1200` | **Hero — Cụm Giải Thưởng (Ảnh 3/3):** Kệ cúp & kỷ niệm chương ngành công nghiệp |

## 2. Khu Vực Lịch Sử Hình Thành & Phát Triển (7 Giai Đoạn × 3 Chương)

| Giai Đoạn | Chương | Tên File Ảnh (Tiếng Anh) | Kích Thước | Nội Dung Hiển Thị |
|---|---|---|---|---|
| **2011 – 2014** | Chương 01 | `hungviet_2011_ch1_founding_five_engineers.jpg` | `2133×1200` | Thành lập xưởng cơ khí với 5 kỹ sư sáng lập |
| **2011 – 2014** | Chương 02 | `hungviet_2011_ch2_first_cnc_lathes.jpg` | `2150×1200` | Đầu tư máy tiện & phay CNC thế hệ đầu |
| **2011 – 2014** | Chương 03 | `hungviet_2011_ch3_initial_qc_team.jpg` | `2150×1200` | Thiết lập tổ kiểm tra chất lượng đầu tiên |
| **2015 – 2016** | Chương 01 | `hungviet_2013_ch1_800sqm_expansion.jpg` | `2133×1200` | Mở rộng nhà xưởng 800 m² & đón tiếp đối tác Nhật |
| **2015 – 2016** | Chương 02 | `hungviet_2013_ch2_gearbox_machining.jpg` | `2150×1200` | Gia công hộp số & chi tiết chính xác cho đối tác FDI |
| **2015 – 2016** | Chương 03 | `hungviet_2017_ch1_iso_certification.jpg` | `2150×1200` | Khánh thành nhà máy 1.500 m² & ký hợp đồng chiến lược |
| **2017 – 2018** | Chương 01 | `hungviet_2024_ch1_leadership_engineers.jpg` | `2150×1200` | Ban lãnh đạo & đội ngũ kỹ sư đạt chuẩn ISO 9001:2015 |
| **2017 – 2018** | Chương 02 | `hungviet_2017_ch2_cmm_metrology_lab.jpg` | `2150×1200` | Thành lập phòng đo kiểm CMM & minh bạch CO/CQ |
| **2017 – 2018** | Chương 03 | `hungviet_2017_ch3_fdi_partnership.jpg` | `2133×1200` | Lễ ký kết gia nhập chuỗi cung ứng Tier-1 cho đối tác FDI |
| **2019 – 2020** | Chương 01 | `hungviet_2019_ch1_bac_ninh_branch.jpg` | `2133×1200` | Khai trương chi nhánh sản xuất tại Bắc Ninh |
| **2019 – 2020** | Chương 02 | `hungviet_2019_ch2_dual_robot_cell.jpg` | `2133×1200` | Phát triển tổ hợp robot kép & giải pháp trọn gói |
| **2019 – 2020** | Chương 03 | `hungviet_2019_ch3_turnkey_assembly.jpg` | `2150×1200` | Duy trì ổn định chuỗi cung ứng & việc làm 75 nhân sự |
| **2021 – 2022** | Chương 01 | `hungviet_2023_ch2_lean_smart_factory.jpg` | `2133×1200` | Mở rộng văn phòng kỹ thuật Đà Nẵng & TP. Hồ Chí Minh |
| **2021 – 2022** | Chương 02 | `hungviet_2011_ch3_initial_qc_team.jpg` | `2150×1200` | Hợp tác đào tạo thế hệ kỹ sư trẻ kế cận *(dùng chung ảnh đội ngũ kỹ sư)* |
| **2021 – 2022** | Chương 03 | `hungviet_2023_ch3_oem_mass_production.jpg` | `2150×1200` | Mở rộng sản xuất OEM đa ngành (ô tô, năng lượng, y tế) |
| **2023 – 2024** | Chương 01 | `hungviet_2023_ch1_central_south_expansion.jpg` | `2133×1200` | Khánh thành tổ hợp nhà máy 5.000 m² chuẩn quốc tế |
| **2023 – 2024** | Chương 02 | `hungviet_2024_ch2_national_awards_hall.jpg` | `3012×1200` | Vinh danh Bằng khen & Giải thưởng Công nghiệp Hỗ trợ |
| **2023 – 2024** | Chương 03 | `hungviet_2013_ch2_gearbox_machining.jpg` | `2150×1200` | Phục vụ 48+ đối tác với tỷ lệ đúng hẹn trên 99% *(dùng chung ảnh sản xuất)* |
| **2025 – Nay** | Chương 01 | `hungviet_2025_ch1_smart_erp_management.jpg` | `2150×1200` | Vận hành đồng bộ hệ thống quản trị thông minh ERP |
| **2025 – Nay** | Chương 02 | `hungviet_2026_ch3_global_export_logistics.jpg` | `2133×1200` | Xuất khẩu trực tiếp linh kiện sang Nhật Bản & ASEAN |
| **2025 – Nay** | Chương 03 | `hungviet_2025_ch3_four_nationwide_branches.jpg` | `2133×1200` | Hệ thống 4 chi nhánh toàn quốc & đội ngũ 120+ nhân sự |

*Ghi chú bổ sung ảnh dự phòng trong bộ:* `hungviet_2013_ch3_alloy_material_testing.jpg` (`2150×1200`), `hungviet_2015_ch1_japan_partners_visit.jpg` (`2133×1200`), `hungviet_2015_ch2_first_5axis_cnc.jpg` (`2150×1200`), `hungviet_2015_ch3_cam_programming.jpg` (`2150×1200`) dùng làm ảnh bổ sung cho các mốc mở rộng xưởng 2013–2015. Khối **CTA Banner cuối trang** dùng chung ảnh `hungviet_factory_exterior_campus.jpg` (`2133×1200`) từ bộ Trang Chủ.

---

# Phần III: Trang Lĩnh Vực Hoạt Động & Sản Phẩm (`HungVietProducts`)

Toàn bộ **20 hình ảnh** riêng của trang Sản Phẩm đã được xuất thành lưới node ảnh độc lập trên canvas (đặt tách riêng phía dưới lưới Trang Chủ) với tên tiếng Anh và kích thước tối thiểu `1600×1200px` trở lên.

## 1. Khu Vực Hero & 04 Trụ Cột Sản Xuất Công Nghiệp

| STT | Tên File Ảnh (Tiếng Anh) | Kích Thước | Khu Vực | Vị Trí Cụ Thể Trên Trang |
|:---:|---|---|---|---|
| **01** | `hungviet_products_hero_oem_facility.jpg` | `2133×1200` | **Hero Banner** | Ảnh chính bên phải khối tiêu đề *"ĐỐI TÁC CHẾ TẠO OEM & TỰ ĐỘNG HÓA NHÀ MÁY"* |
| **02** | `hungviet_products_hero_showroom_bg.jpg` | `2560×1429` | **Hero Banner** | Ảnh nền mờ toàn khung phía sau phần Hero |
| **03** | `hungviet_pillar_01_cnc_mass_production.jpg` | `2133×1200` | **04 Trụ Cột** (Tab 01) | Ảnh hiển thị khi chọn **01 // CNC — Gia công CNC Chính xác** |
| **04** | `hungviet_pillar_02_turnkey_machinery.jpg` | `2133×1200` | **04 Trụ Cột** (Tab 02) | Ảnh hiển thị khi chọn **02 // MACHINERY — Chế tạo Máy & Dây chuyền** |
| **05** | `hungviet_pillar_03_robotics_automation.jpg` | `2133×1200` | **04 Trụ Cột** (Tab 03) | Ảnh hiển thị khi chọn **03 // ROBOTICS — Robot & Tự động hóa** |
| **06** | `hungviet_pillar_04_tooling_jigs_gauges.jpg` | `2133×1200` | **04 Trụ Cột** (Tab 04) | Ảnh hiển thị khi chọn **04 // TOOLING — Đồ gá, Khuôn & Dưỡng kiểm** |

## 2. Danh Mục Năng Lực & Cụm Giải Pháp B2B (6 Thẻ Portfolio)

| Mã Thẻ | Tên File Ảnh (Tiếng Anh) | Kích Thước | Vị Trí Cụ Thể Trên Trang |
|:---:|---|---|---|
| **HV-CNC-01** | `hungviet_portfolio_01_shafts_helical_gears.jpg` | `2133×1200` | Thẻ **Trục truyền động & Bánh răng xoắn** |
| **HV-CNC-02** | `hungviet_portfolio_02_gearbox_hydraulic_housing.jpg` | `2133×1200` | Thẻ **Vỏ hộp số & Thân van thủy lực** |
| **HV-MCH-03** | `hungviet_portfolio_03_auto_assembly_inspection.jpg` | `2133×1200` | Thẻ **Máy lắp ráp & Kiểm tra tự động** |
| **HV-RBT-04** | `hungviet_portfolio_04_robot_welding_tending_cell.jpg` | `2133×1200` | Thẻ **Trạm Robot hàn & Cấp phôi CNC** |
| **HV-JIG-05** | `hungviet_portfolio_05_machining_jigs_go_nogo.jpg` | `2133×1200` | Thẻ **Đồ gá gia công & Dưỡng kiểm Go/No-Go** |
| **HV-SYS-06** | `hungviet_portfolio_06_smart_conveyor_sorting.jpg` | `2133×1200` | Thẻ **Hệ thống Băng tải & Phân loại thông minh** |

## 3. Dải Vật Liệu & Hợp Kim Đạt Chuẩn CO/CQ (8 Thẻ Chạy Ngang)

| STT | Tên File Ảnh (Tiếng Anh) | Kích Thước | Nhóm Vật Liệu Hiển Thị |
|:---:|---|---|---|
| **01** | `hungviet_prod_mat_01_aluminum_al6061_al7075.jpg` | `2133×1200` | **Nhôm hợp kim (AL6061-T6 / AL7075)** |
| **02** | `hungviet_prod_mat_02_stainless_sus304_316l.jpg` | `2133×1200` | **Thép không gỉ (SUS304 / SUS316L / SUS440C)** |
| **03** | `hungviet_prod_mat_03_alloy_steel_scm440_skd11.jpg` | `2133×1200` | **Thép hợp kim & Khuôn (SCM440 / SKD11)** |
| **04** | `hungviet_prod_mat_04_titanium_ti6al4v_grade5.jpg` | `2133×1200` | **Titan hàng không & y tế (Ti-6Al-4V Grade 5)** |
| **05** | `hungviet_prod_mat_05_engineering_plastics_peek_esd.jpg` | `2133×1200` | **Nhựa kỹ thuật & ESD (PEEK / POM-C / Bakelite)** |
| **06** | `hungviet_prod_mat_06_brass_copper_c3604_c1100.jpg` | `2133×1200` | **Đồng thau & Đồng đỏ (C3604 / C1100)** |
| **07** | `hungviet_prod_mat_07_hardened_sus440c_17_4ph.jpg` | `2133×1200` | **Inox tôi cứng (SUS440C / 17-4PH)** |
| **08** | `hungviet_prod_mat_08_ductile_iron_adc12_casting.jpg` | `2133×1200` | **Gang cầu & Nhôm đúc (FCD450 / ADC12)** |

*Ghi chú:* Khối **CTA Banner cuối trang** dùng chung ảnh `hungviet_factory_exterior_campus.jpg` (`2133×1200`) từ bộ Trang Chủ.

---

# Phần IV: Trang Năng Lực Sản Xuất (`HungVietCapabilities`)

Toàn bộ **8 hình ảnh** riêng của trang Năng Lực Sản Xuất đã được xuất thành lưới node ảnh độc lập trên canvas (đặt bên phải lưới ảnh Sản Phẩm) với tên tiếng Anh và kích thước tối thiểu `1600×1200px` trở lên.

## Bảng Ánh Xạ Vị Trí Gắn Ảnh

| STT | Tên File Ảnh (Tiếng Anh) | Kích Thước | Khu Vực | Vị Trí Cụ Thể Trên Trang |
|:---:|---|---|---|---|
| **01** | `hungviet_cap_hero_industrial_machining.jpg` | `2133×1200` | **Hero Banner** | Ảnh chính bên phải khối tiêu đề *"NĂNG LỰC SẢN XUẤT QUY MÔ CÔNG NGHIỆP"* |
| **02** | `hungviet_cap_hero_cnc_hall_bg.jpg` | `2560×1429` | **Hero Banner** | Ảnh nền mờ toàn khung phía sau phần Hero |
| **03** | `hungviet_cap_01_dmg_mori_dmu_5axis.jpg` | `2150×1200` | **Hệ Thống Máy Móc** (Thẻ 01) | Máy phay CNC 5 trục **DMG MORI — DMU 50 / DMU 75 monoBLOCK** |
| **04** | `hungviet_cap_02_mazak_variaxis_5axis.jpg` | `1607×1200` | **Hệ Thống Máy Móc** (Thẻ 02) | Trung tâm gia công 5 trục **Yamazaki Mazak — VARIAXIS i-700 / i-800** |
| **05** | `hungviet_cap_03_citizen_cincom_swiss.jpg` | `1607×1200` | **Hệ Thống Máy Móc** (Thẻ 03) | Máy tiện đùn Thụy Sĩ **Citizen — Cincom L20 / M32 VIII** |
| **06** | `hungviet_cap_04_sodick_wire_edm.jpg` | `2150×1200` | **Hệ Thống Máy Móc** (Thẻ 04) | Máy cắt dây tia lửa điện **Sodick — ALN600G Wire EDM** |
| **07** | `hungviet_cap_05_mitutoyo_cmm_3d_lab.jpg` | `2150×1200` | **Hệ Thống Máy Móc** (Thẻ 05) | Máy đo tọa độ 3D phòng lạnh **Mitutoyo — CRYSTA-Apex S 9168 CMM** |
| **08** | `hungviet_cap_06_fanuc_robot_automation_cell.jpg` | `2150×1200` | **Hệ Thống Máy Móc** (Thẻ 06) | Trạm robot cấp phôi tự động **FANUC — R-2000iC Robot Cell** |

*Ghi chú:* Khối **CTA Banner cuối trang** dùng chung ảnh `hungviet_factory_exterior_campus.jpg` (`2133×1200`) từ bộ Trang Chủ.

---

# Phần V: Trang Vật Liệu & Xử Lý Bề Mặt (`HungVietMaterials`)

Trang Vật Liệu có **6 hình ảnh riêng** (Xử lý bề mặt & Kiểm định IQC) đã được xuất thành lưới node ảnh độc lập trên canvas (bên dưới lưới ảnh Năng Lực Sản Xuất) với tên tiếng Anh và kích thước `1600×1200px`, đồng thời dùng chung 8 ảnh danh mục hợp kim từ bộ Sản Phẩm.

## 1. Xử Lý Bề Mặt, Nhiệt Luyện & Chứng Nhận IQC (6 Ảnh Riêng)

| STT | Tên File Ảnh (Tiếng Anh) | Kích Thước | Khu Vực | Vị Trí Cụ Thể Trên Trang |
|:---:|---|---|---|---|
| **01** | `hungviet_surface_01_hard_anodize_mil_a_8625.jpg` | `1600×1200` | **Xử Lý Bề Mặt** (Tab 01) | Ảnh thực tế khi chọn **01 // Anodize Cứng & Màu (MIL-A-8625)** |
| **02** | `hungviet_surface_02_electroless_nickel_hard_chrome.jpg` | `1600×1200` | **Xử Lý Bề Mặt** (Tab 02) | Ảnh thực tế khi chọn **02 // Mạ Niken Hóa & Crom Cứng** |
| **03** | `hungviet_surface_03_vacuum_heat_treatment.jpg` | `1600×1200` | **Xử Lý Bề Mặt** (Tab 03) | Ảnh thực tế khi chọn **03 // Nhiệt Luyện Chân Không** |
| **04** | `hungviet_surface_04_passivation_electropolishing.jpg` | `1600×1200` | **Xử Lý Bề Mặt** (Tab 04) | Ảnh thực tế khi chọn **04 // Thụ Động Hóa & Điện Hóa** |
| **05** | `hungviet_iqc_01_qr_heat_number_traceability.jpg` | `1600×1200` | **Chứng Nhận & Truy Xuất** (Thẻ trên) | Ảnh **Mã QR Truy Xuất Số Lô (`Heat No.`)** |
| **06** | `hungviet_iqc_02_mill_test_co_cq_blueprint.jpg` | `1600×1200` | **Chứng Nhận & Truy Xuất** (Thẻ dưới) | Ảnh **Bản Vẽ Kỹ Thuật & Hồ Sơ Mill Test (`CO/CQ`)** |

## 2. Danh Mục Phôi Kim Loại & Nhựa Kỹ Thuật (8 Ảnh Dùng Chung Với Trang Sản Phẩm)

8 thẻ vật liệu trong mục **Danh mục phôi kim loại & nhựa kỹ thuật** dùng chung 8 ảnh `hungviet_prod_mat_01` → `hungviet_prod_mat_08` (`2133×1200`) đã xuất ở **Phần III**. Khối **CTA Banner cuối trang** dùng chung ảnh `hungviet_factory_exterior_campus.jpg` (`2133×1200`) từ bộ Trang Chủ.

---

# Phần VI: Trang Quy Trình Sản Xuất (`HungVietProcess`)

Toàn bộ **8 hình ảnh** riêng của trang Quy Trình Sản Xuất đã được xuất thành lưới node ảnh độc lập trên canvas (đặt gọn bên dưới lưới ảnh Sản Phẩm) với tên tiếng Anh và kích thước `2133×1200px`.

## Bảng Ánh Xạ Vị Trí Gắn Ảnh

| STT | Tên File Ảnh (Tiếng Anh) | Kích Thước | Khu Vực | Vị Trí Cụ Thể Trên Trang |
|:---:|---|---|---|---|
| **01** | `hungviet_proc_01_hero_and_dfm_analysis.jpg` | `2133×1200` | **Hero & Sơ Đồ 6 Bước** (Bước 01) | Ảnh chính bên phải Hero **&** ảnh hiển thị khi chọn **01 // Tiếp nhận & DFM** |
| **02** | `hungviet_proc_hero_workflow_bg.jpg` | `2133×1200` | **Hero Banner** | Ảnh nền mờ toàn khung phía sau phần Hero |
| **03** | `hungviet_proc_02_iqc_oes_spectroscopy.jpg` | `2133×1200` | **Sơ Đồ 6 Bước** (Bước 02) | Ảnh hiển thị khi chọn **02 // Phôi & IQC OES** |
| **04** | `hungviet_proc_03_cam_programming_jigs.jpg` | `2133×1200` | **Sơ Đồ 6 Bước** (Bước 03) | Ảnh hiển thị khi chọn **03 // Lập trình CAM** |
| **05** | `hungviet_proc_04_cnc_5axis_machining.jpg` | `2133×1200` | **Sơ Đồ 6 Bước** (Bước 04) | Ảnh hiển thị khi chọn **04 // Gia công CNC** |
| **06** | `hungviet_proc_05_surface_heat_treatment.jpg` | `2133×1200` | **Sơ Đồ 6 Bước** (Bước 05) | Ảnh hiển thị khi chọn **05 // Bề mặt & Nhiệt** |
| **07** | `hungviet_proc_06_cmm_3d_oqc_inspection.jpg` | `2133×1200` | **Sơ Đồ 6 Bước** (Bước 06) | Ảnh hiển thị khi chọn **06 // CMM & Xuất xưởng** |
| **08** | `hungviet_proc_07_global_logistics_delivery.jpg` | `2133×1200` | **Năng Lực Vận Chuyển** | Ảnh minh họa sơ đồ giao nhận nội địa & xuất khẩu ở khu vực *"Giao hàng đúng hẹn. Mọi điểm đến."* |

*Ghi chú:* Khối **CTA Banner cuối trang** dùng chung ảnh `hungviet_factory_exterior_campus.jpg` (`2133×1200`) từ bộ Trang Chủ.

---

# Phần VII: Trang Liên Hệ & Báo Giá Kỹ Thuật (`HungVietContact`)

Sau khi rà soát toàn bộ trang Liên Hệ (`HungVietContact` & bản Mobile), trang này chỉ sử dụng **1 hình ảnh duy nhất** (các phần còn lại là form báo giá kỹ thuật, thông tin nhà máy, và icon SVG). Ảnh bản đồ đã được xuất thành node ảnh độc lập trên canvas với chiều cao tối đa `3200px` và chiều rộng giữ đúng tỷ lệ gốc (`2389×3200px`).

## Bảng Ánh Xạ Vị Trí Gắn Ảnh

| STT | Tên File Ảnh (Tiếng Anh) | Kích Thước | Khu Vực | Vị Trí Cụ Thể Trên Trang |
|:---:|---|---|---|---|
| **01** | `hungviet_contact_vietnam_factory_map.jpg` | `2389×3200` | **Bản Đồ Vị Trí & Kết Nối Logistics** | Bản đồ 2D Việt Nam & vị trí nhà máy Hưng Việt (Văn Lâm, Hưng Yên) ở khu vực bên dưới Form Yêu Cầu Báo Giá |

