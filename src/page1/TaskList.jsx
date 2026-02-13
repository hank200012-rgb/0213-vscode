import React, { useState, useEffect } from 'react';
import api from '../api/api';
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";

const TaskList = ({ user }) => {
    const [taskList, setTaskList] = useState([]);
    const isAdmin = user?.role === 'ADMIN';

    // 업무 목록 조회
    const fetchTaskList = async () => {
        try {
            const response = await api.get('/api/task');
            setTaskList(response.data);
        } catch (error) {
            console.error('업무 목록 조회 실패:', error);
            alert('업무 목록을 불러오는데 실패했습니다.');
        }
    };

    useEffect(() => {
        fetchTaskList();
    }, []);

    // 상태 변경 핸들러
    const handleStatusChange = async (taskId, newStatus) => {
        try {
            await api.patch(`/api/task/${taskId}/status`, { status: newStatus });
            alert('상태가 변경되었습니다.');
            fetchTaskList();
        } catch (error) {
            console.error('상태 변경 실패:', error);
            alert('상태 변경에 실패했습니다.');
        }
    };

    // 담당자 변경 핸들러 (ADMIN 전용)
    const handleAssigneeChange = async (taskId) => {
        const newUserId = prompt('새 담당자 ID를 입력하세요:');
        if (!newUserId) return;

        try {
            await api.put(`/api/task/${taskId}/assignee`, {
                userId: Number(newUserId)
            });
            alert('담당자가 변경되었습니다.');
            fetchTaskList();
        } catch (error) {
            console.error('담당자 변경 실패:', error);
            alert('담당자 변경에 실패했습니다.');
        }
    };

    // 업무 삭제 핸들러 (2026-02-12 추가)
    const handleDelete = async (taskId) => {
        if (!window.confirm('정말 이 업무를 삭제하시겠습니까?')) {
            return;
        }

        try {
            await api.delete(`/api/task/${taskId}`);
            alert('업무가 삭제되었습니다.');
            fetchTaskList();
        } catch (error) {
            console.error('업무 삭제 실패:', error);
            alert('업무 삭제에 실패했습니다.');
        }
    };

    // 상태별 색상 (2026-02-12 변경: 밝은 테마용)
    const getStatusColor = (status) => {
        switch (status) {
            case 'TODO': return 'bg-gray-200 text-gray-800';
            case 'IN_PROGRESS': return 'bg-blue-200 text-blue-800';
            case 'DONE': return 'bg-green-200 text-green-800';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        // ⭐ 2026-02-12 UI 변경: Flowbite React 컴포넌트 사용 + 밝은 테마 + 액션 버튼 가로 배치
        <div className="p-6">
            <div className="mb-6">
                <h2 className="text-3xl font-black text-gray-800">업무 목록</h2>
                <p className="text-sm text-gray-500 mt-1">등록된 모든 업무를 관리합니다</p>
            </div>

            <div className="overflow-x-auto">
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableHeadCell>제목</TableHeadCell>
                            <TableHeadCell>설명</TableHeadCell>
                            <TableHeadCell>담당자</TableHeadCell>
                            <TableHeadCell>상태</TableHeadCell>
                            <TableHeadCell>기한</TableHeadCell>
                            <TableHeadCell>
                                <span className="sr-only">액션</span>
                            </TableHeadCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className="divide-y">
                        {taskList.map((task) => (
                            <TableRow key={task.id} className="bg-white">
                                <TableCell className="whitespace-nowrap font-medium text-gray-900">
                                    {task.title}
                                </TableCell>
                                <TableCell>{task.description}</TableCell>
                                <TableCell>{task.assigneeName || '미배정'}</TableCell>
                                <TableCell>
                                    <select
                                        value={task.status}
                                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                        className={`px-3 py-1.5 rounded-lg font-semibold text-xs cursor-pointer border-none focus:ring-2 focus:ring-blue-500 ${getStatusColor(task.status)}`}
                                    >
                                        <option value="TODO">대기</option>
                                        <option value="IN_PROGRESS">진행중</option>
                                        <option value="DONE">완료</option>
                                    </select>
                                </TableCell>
                                <TableCell>{task.dueDate}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        {isAdmin && (
                                            <button
                                                onClick={() => handleAssigneeChange(task.id)}
                                                className="font-medium text-blue-600 hover:underline"
                                            >
                                                Edit
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(task.id)}
                                            className="font-medium text-red-600 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {taskList.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-100 mt-6">
                    <p className="text-gray-400 text-sm">등록된 업무가 없습니다.</p>
                </div>
            )}
        </div>
    );
};

export default TaskList;