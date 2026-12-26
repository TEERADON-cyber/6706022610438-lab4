// App: ขอรายการจาก API แล้วแสดงผล
//
// CP1 ดึงด้วย fetch + useEffect
//   - state 3 ตัว: items, loading (เริ่มที่ true), error (เริ่มที่ "")
//   - useEffect เรียก getItems() จาก ./api
//   - กำลังโหลด: <p>กำลังโหลด...</p>
//   - ผิดพลาด: <p role="alert">ข้อความ</p>
//   - สำเร็จ: บรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" และ <EquipmentList items={items} />
//     นับที่ว่างด้วย listAvailable(items) จาก ./domain/borrowRules
//
// CP2 เปลี่ยนเป็น useQuery
//   - ครอบแอปด้วย QueryClientProvider ใน main.tsx ก่อน
//   - ลบ useEffect และ state 3 ตัว ใช้ useQuery({ queryKey: ["items"], queryFn: getItems })
//
// CP3 ใส่ <AddForm /> เหนือบรรทัดสรุป แล้วเขียน mutation ใน AddForm.tsx และ EquipmentRow.tsx
import { useQuery } from "@tanstack/react-query";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { listAvailable } from "./domain/borrowRules";
import { itemsQuery } from "./queries";

function Items() {
  const { data, isPending, isError, error } = useQuery(itemsQuery);

  if (isPending) return <p>กำลังโหลด...</p>;
  if (isError) return <p role="alert">{error.message}</p>;

  return (
    <>
      <AddForm />
      <p>
        มีอุปกรณ์ {data.length} รายการ · ว่าง {listAvailable(data).length}
      </p>
      <EquipmentList items={data} />
    </>
  );
}

export default function App() {
  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <Items />
    </main>
  );
}
