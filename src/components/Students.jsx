import React, { useState } from 'react';
import { UserPlus, Search, Edit2, Trash2, X } from 'lucide-react';

const Students = ({ students, setStudents }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [editingStudent, setEditingStudent] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        gender: 'Male',
        grade: 'Form 1',
        section: 'A',
        parentName: '',
        parentPhone: ''
    });

    const handleOpenModal = (student = null) => {
        if (student) {
            setEditingStudent(student);
            setFormData(student);
        } else {
            setEditingStudent(null);
            setFormData({
                fullName: '',
                gender: 'Male',
                grade: 'Form 1',
                section: 'A',
                parentName: '',
                parentPhone: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingStudent(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingStudent) {
            setStudents(students.map(s => s.id === editingStudent.id ? { ...formData, id: s.id } : s));
        } else {
            setStudents([...students, { ...formData, id: Date.now() }]);
        }
        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            setStudents(students.filter(s => s.id !== id));
        }
    };

    const filteredStudents = students.filter(s => 
        s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.parentName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div style={{ position: 'relative', width: '300px' }}>
                    <Search 
                        size={18} 
                        style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} 
                    />
                    <input 
                        type="text" 
                        placeholder="Search students..." 
                        className="form-input" 
                        style={{ paddingLeft: '40px' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="btn btn-primary" onClick={() => handleOpenModal()}>
                    <UserPlus size={18} />
                    Add Student
                </button>
            </div>

            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Student Name</th>
                            <th>Grade/Section</th>
                            <th>Parent Info</th>
                            <th>Gender</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.map((student) => (
                            <tr key={student.id}>
                                <td className="font-bold">{student.fullName}</td>
                                <td>{student.grade} - {student.section}</td>
                                <td>
                                    <div className="user-name">{student.parentName}</div>
                                    <div className="user-role">{student.parentPhone}</div>
                                </td>
                                <td>{student.gender}</td>
                                <td>
                                    <div className="flex gap-2">
                                        <button className="btn" style={{ padding: '6px', color: 'var(--color-accent-green)' }} onClick={() => handleOpenModal(student)}>
                                            <Edit2 size={16} />
                                        </button>
                                        <button className="btn" style={{ padding: '6px', color: 'var(--color-accent-red)' }} onClick={() => handleDelete(student.id)}>
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredStudents.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                                    No students found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content animate-fade-in">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold">{editingStudent ? 'Edit Student' : 'New Student'}</h3>
                            <button onClick={handleCloseModal} style={{ background:'none', border:'none', cursor:'pointer', color:'#9ca3af' }}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="flex gap-4 mb-4">
                                <div style={{ flex: 2 }}>
                                    <label className="block text-sm font-medium mb-1">Full Name</label>
                                    <input 
                                        type="text" 
                                        className="form-input" 
                                        required 
                                        value={formData.fullName}
                                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label className="block text-sm font-medium mb-1">Gender</label>
                                    <select 
                                        className="form-input"
                                        value={formData.gender}
                                        onChange={(e) => setFormData({...formData, gender: e.target.value})}
                                    >
                                        <option>Male</option>
                                        <option>Female</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-4 mb-4">
                                <div style={{ flex: 1 }}>
                                    <label className="block text-sm font-medium mb-1">Grade</label>
                                    <select 
                                        className="form-input"
                                        value={formData.grade}
                                        onChange={(e) => setFormData({...formData, grade: e.target.value})}
                                    >
                                        <option>Form 1</option>
                                        <option>Form 2</option>
                                        <option>Form 3</option>
                                        <option>Form 4</option>
                                    </select>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label className="block text-sm font-medium mb-1">Section</label>
                                    <select 
                                        className="form-input"
                                        value={formData.section}
                                        onChange={(e) => setFormData({...formData, section: e.target.value})}
                                    >
                                        <option value="A">Section A</option>
                                        <option value="B">Section B</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Parent Name</label>
                                <input 
                                    type="text" 
                                    className="form-input" 
                                    required 
                                    value={formData.parentName}
                                    onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium mb-1">Phone Number</label>
                                <input 
                                    type="tel" 
                                    className="form-input" 
                                    required 
                                    value={formData.parentPhone}
                                    onChange={(e) => setFormData({...formData, parentPhone: e.target.value})}
                                />
                            </div>
                            <div className="flex justify-end gap-3">
                                <button type="button" className="btn" style={{ background:'#f3f4f6', color:'#4b5563' }} onClick={handleCloseModal}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingStudent ? 'Update Student' : 'Save Student'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Students;
