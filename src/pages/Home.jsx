import { useState } from "react";
import Cookies from "js-cookie";
import { GoogleLogin } from '@react-oauth/google';

export default function Home() {
    const [isLoading, setIsLoading] = useState(false);

    return (
        <div >
            <div className="home-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', padding: '20px' }}>
                
                <h1 className="text-3xl font-bold mb-4 text-slate-800">Welcome to Tic Tac Toe!</h1>
                <p className="text-sm text-slate-500 mb-8 max-w-[280px]">
                    กรุณาลงชื่อเข้าใช้งานระบบด้วยบัญชี Google ของคุณเพื่อเริ่มต้นใช้งาน
                </p>
                <br />
                {/* Google Login Button & Loading State */}
                <div className="w-full flex justify-center relative min-h-[44px]" style={{width: '280px'}}>
                    {isLoading ? (
                        <div className="flex items-center space-x-2 text-slate-500 text-sm">
                            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                            <span>กำลังเข้าสู่ระบบ...</span>
                        </div>
                    ) : (
                        <GoogleLogin
                            onSuccess={credentialResponse => {
                                setIsLoading(true); // เปิด Loading เพื่อความสมูทก่อนรีโหลดหน้า
                                const token = credentialResponse.credential;
                                
                                Cookies.set('token', token, { 
                                    expires: 1 / 24, 
                                    secure: process.env.NODE_ENV === 'production',
                                    sameSite: 'lax'
                                });

                                window.location.reload();
                            }}
                            onError={() => {
                                console.error('Google Login Failed');
                                alert('เกิดข้อผิดพลาดในการล็อกอิน กรุณาลองใหม่อีกครั้ง');
                            }}
                            // ปรับแต่งสไตล์ปุ่ม Google เบื้องต้นผ่าน Props ของเขาเอง
                            theme="outline"
                            size="large"
                            shape="pill"
                            width="280px"
                        />
                    )}
                </div>
                <br />
                <p className="text-xs text-slate-400 mt-4 max-w-[280px] text-center">
                    * ข้อมูลการเข้าสู่ระบบจะถูกเก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น และจะไม่ถูกแชร์กับอุปกรณ์หรือเบราว์เซอร์อื่น ๆ
                </p>

            </div>
        </div>
    );
}