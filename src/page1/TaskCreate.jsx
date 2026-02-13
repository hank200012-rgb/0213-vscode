import React, { useState } from 'react';
import api from '../api/api';

const TaskCreate = ({ user }) => {
    const isAdmin = user?.role === 'ADMIN';

    const [taskData, setTaskData] = useState({
        title: '',
        description: '',
        dueDate: '',
        employeeId: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTaskData({
            ...taskData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log('디버깅 시작');
        console.log('user prop:', user);
        console.log('user?.id:', user?.id);
        console.log('user?.employeeId:', user?.employeeId);
        console.log('isAdmin:', isAdmin);

        const submitData = {
            title: taskData.title,
            description: taskData.description,
            dueDate: taskData.dueDate,
            employeeId: isAdmin ? taskData.employeeId : user?.employeeId,
            userId: user?.id
        };

        console.log('전송할 데이터:', submitData);
        console.log('employeeId 값:', submitData.employeeId);
        console.log('userId 값:', submitData.userId);

        try {
            const response = await api.post('/api/task', submitData);
            alert('업무가 등록되었습니다!');
            setTaskData({
                title: '',
                description: '',
                dueDate: '',
                employeeId: ''
            });
        } catch (error) {
            console.error('업무 등록 실패:', error);
            alert('업무 등록에 실패했습니다.');
        }
    };

    return (
        // ⭐ 2026-02-12 UI 개선: 전체 레이아웃 변경
        <div className="max-w-4xl mx-auto">
            {/* ⭐ 2026-02-12 UI 개선: 헤더 추가 */}
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl">
                    📝
                </div>
                <div>
                    <h2 className="text-2xl font-black text-gray-800">업무 등록</h2>
                    <p className="text-sm text-gray-500">시스템에 새로운 구성원을 추가합니다. 모든 정보는 인사 기록으로 관리됩니다.</p>
                </div>
            </div>

            {/* ⭐ 2026-02-12 UI 개선: 카드 스타일 적용 */}
            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* ⭐ 2026-02-12 UI 개선: 2열 그리드 레이아웃 */}
                    <div className="grid grid-cols-2 gap-6">
                        {/* 업무 제목 */}
                        <div>
                            <label className="block text-sm font-bold text-gray-600 mb-2">
                                업무 제목 <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    📝
                                </div>
                                <input
                                    type="text"
                                    name="title"
                                    value={taskData.title}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                                    placeholder="업무 제목을 입력하세요"
                                />
                            </div>
                        </div>

                        {/* 마감일 */}
                        <div>
                            <label className="block text-sm font-bold text-gray-600 mb-2">
                                마감일 <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    📅
                                </div>
                                <input
                                    type="date"
                                    name="dueDate"
                                    value={taskData.dueDate}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    {/* 업무 설명 - 전체 너비 */}
                    <div>
                        <label className="block text-sm font-bold text-gray-600 mb-2">
                            업무 설명 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <div className="absolute left-4 top-4 text-gray-400">
                                📄
                            </div>
                            <textarea
                                name="description"
                                value={taskData.description}
                                onChange={handleChange}
                                required
                                rows="4"
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none"
                                placeholder="업무 설명을 입력하세요"
                            />
                        </div>
                    </div>

                    {/* 관리자만: 사원 ID 입력 */}
                    {isAdmin && (
                        <div>
                            <label className="block text-sm font-bold text-gray-600 mb-2">
                                할당할 사원 ID <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                    👤
                                </div>
                                <input
                                    type="number"
                                    name="employeeId"
                                    value={taskData.employeeId}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                                    placeholder="ex) 1"
                                />
                            </div>
                        </div>
                    )}

                    {/* ⭐ 2026-02-12 UI 개선: 안내 메시지 스타일 변경 */}
                    {!isAdmin && (
                        <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl flex items-start gap-3">
                            <span className="text-2xl">💡</span>
                            <div>
                                <p className="text-sm font-bold text-blue-800">
                                    초기 비밀번호는 <span className="text-blue-600">1111</span>로 자동 설정됩니다.
                                </p>
                                <p className="text-xs text-blue-600 mt-1">
                                    로그인 후 변경을 권장하세요.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* ⭐ 2026-02-12 UI 개선: 버튼 스타일 변경 (파란색 → 검은색) */}
                    <button
                        type="submit"
                        className="w-full py-4 bg-[#212529] hover:bg-[#343A40] text-white rounded-2xl font-bold shadow-lg transition-all"
                    >
                        업무 등록 
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TaskCreate;