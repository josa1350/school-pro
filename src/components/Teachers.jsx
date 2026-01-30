import React, { useState } from 'react';
import { UserPlus, Briefcase, Edit2, Trash2, X } from 'lucide-react';

const Teachers = ({ teachers, setTeachers }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        gender: 'Male',
        subject: 'Mathematics',
        salary: '0.00'
    });

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setTeachers([...teachers, { ...formData, id: Date.now() }]);
        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this teacher?')) {
            setTeachers(teachers.filter(t => t.id !== id));
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="flex justify-end mb-6">
                <button className="btn btn-primary" onClick={handleOpenModal}>
                    <UserPlus size={18} />
                    Add Teacher
                </button>
            </div>

            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Teacher Name</th>
                            <th>Subject</th>
                            <th>Phone</th>
                            <th>Salary</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teachers.map((teacher) => (
                            <tr key={teacher.id}>
                                <td className="font-bold">{teacher.name}</td>
                                <td>{teacher.subject}</td>
                                <td>{teacher.phone}</td>
                                <td>${teacher.salary}</td>
                                <td>
                                    <button className="btn" style={{ color: 'var(--color-accent-red)' }} onClick={() => handleDelete(teacher.id)}>
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {teachers.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                                    No teachers found.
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
                            <h3 className="text-xl font-bold">New Teacher</h3>
                            <button onClick={handleCloseModal} style={{ background:'none', border:'none', cursor:'pointer' }}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Full Name</label>
                                <input type="text" className="form-input" required onChange={(e) => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-1">Phone Number</label>
                                <input type="tel" className="form-input" required onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                            </div>
                            <div className="flex gap-4 mb-4">
                                <div style={{ flex: 1 }}>
                                    <label className="block text-sm font-medium mb-1">Subject</label>
                                    <select className="form-input" onChange={(e) => setFormData({...formData, subject: e.target.value})}>
                                        <option>Mathematics</option>
                                        <option>Science</option>
                                        <option>English</option>
                                        <option>Somali</option>
                                        <option>Arabic</option>
                                    </select>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label className="block text-sm font-medium mb-1">Salary ($)</label>
                                    <input type="number" className="form-input" step="0.01" onChange={(e) => setFormData({...formData, salary: e.target.value})} />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 mt-6">
                                <button type="button" className="btn" onClick={handleCloseModal} style={{ background:'#f3f4f6' }}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Save Teacher</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Teachers;
