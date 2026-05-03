import Button from "@/components/common/Button";
import Input from "@/components/common/Input";

export default function LoginForm() {
  return (
    <form className="space-y-5 rounded-3xl bg-white p-6 shadow-sm">
      <Input label="อีเมล" type="email" placeholder="you@example.com" />
      <Input label="รหัสผ่าน" type="password" placeholder="••••••••" />
      <Button label="เข้าสู่ระบบ" type="submit" className="w-full" />
    </form>
  );
}
