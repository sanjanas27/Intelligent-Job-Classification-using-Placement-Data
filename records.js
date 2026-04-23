
// document.addEventListener('DOMContentLoaded', () => {
//     initPlacedStudentsManagement();
    
//     const addPlacedStudentBtn = document.getElementById('addPlacedStudentBtn');
//     const addPlacedStudentModal = document.getElementById('addPlacedStudentModal');
//     const addPlacedStudentForm = document.getElementById('addPlacedStudentForm');
    
//     addPlacedStudentBtn.onclick = () => {
//         addPlacedStudentModal.style.display = "block";
//         populateStudentSelect();
//         populateDepartments();
//     };

//     document.querySelectorAll('.close').forEach(btn => {
//         btn.onclick = () => {
//             addPlacedStudentModal.style.display = "none";
//         };
//     });
    
//     window.onclick = (event) => {
//         if (event.target == addPlacedStudentModal) {
//             addPlacedStudentModal.style.display = "none";
//         }
//     };

//     addPlacedStudentForm.onsubmit = async (e) => {
//         e.preventDefault();
//         await savePlacementRecord();
//     };
    
//     // Update student details when student is selected
//     document.getElementById('studentSelect').addEventListener('change', updateStudentDetails);
// });

// let currentPage = 1;
// const ITEMS_PER_PAGE = 10;

// async function initPlacedStudentsManagement() {
//     const batchFilter = document.getElementById('batchFilter');
//     const departmentFilter = document.getElementById('departmentFilter');
//     const companyInput = document.getElementById('companyInput');
//     const searchInput = document.getElementById('searchInput');
//     const applyFiltersBtn = document.getElementById('applyFilters');
//     const resetFiltersBtn = document.getElementById('resetFilters');

//     await loadPlacedStudentsData();

//     applyFiltersBtn.addEventListener('click', () => {
//         currentPage = 1;
//         loadPlacedStudentsData();
//     });
//     resetFiltersBtn.addEventListener('click', resetFilters);
//     searchInput.addEventListener('input', debounce(() => {
//         currentPage = 1;
//         loadPlacedStudentsData();
//     }, 300));
// }

// async function loadPlacedStudentsData() {
//     try {
//         const filters = {
//             batch: document.getElementById('batchFilter').value.trim(),
//             department: document.getElementById('departmentFilter').value,
//             company: document.getElementById('companyInput').value.trim(),
//             search: document.getElementById('searchInput').value.trim(),
//             page: currentPage,
//             limit: ITEMS_PER_PAGE
//         };

//         const queryString = new URLSearchParams(filters).toString();
//         const response = await fetch(`http://localhost:5000/api/placed-students?${queryString}`);
//         const data = await response.json();

//         renderPlacedStudentsTable(data.data);
//         renderPagination(data.total, data.page, data.limit);
//         updateSummaryStats(data);
//     } catch (error) {
//         console.error('Error loading data:', error);
//         alert('Error loading placement data');
//     }
// }

// function renderPagination(total, currentPage, limit) {
//     const totalPages = Math.ceil(total / limit);
//     const paginationContainer = document.getElementById('pagination');
//     paginationContainer.innerHTML = '';

//     if (totalPages <= 1) return;

//     const createPageButton = (page, text) => {
//         const button = document.createElement('button');
//         button.textContent = text || page;
//         button.classList.add('pagination-btn');
//         if (page === currentPage) button.classList.add('active');
//         button.onclick = () => {
//             currentPage = page;
//             loadPlacedStudentsData();
//         };
//         return button;
//     };

//     // Previous button
//     if (currentPage > 1) {
//         paginationContainer.appendChild(createPageButton(currentPage - 1, '←'));
//     }

//     // Page numbers
//     for (let i = 1; i <= totalPages; i++) {
//         if (
//             i === 1 || 
//             i === totalPages || 
//             (i >= currentPage - 2 && i <= currentPage + 2)
//         ) {
//             paginationContainer.appendChild(createPageButton(i));
//         } else if (
//             i === currentPage - 3 || 
//             i === currentPage + 3
//         ) {
//             const ellipsis = document.createElement('span');
//             ellipsis.textContent = '...';
//             ellipsis.classList.add('pagination-ellipsis');
//             paginationContainer.appendChild(ellipsis);
//         }
//     }

//     // Next button
//     if (currentPage < totalPages) {
//         paginationContainer.appendChild(createPageButton(currentPage + 1, '→'));
//     }
// }

// async function populateStudentSelect() {
//     try {
//         const response = await fetch('http://localhost:5000/api/students');
//         const students = await response.json();
        
//         const studentSelect = document.getElementById('studentSelect');
//         studentSelect.innerHTML = '<option value="">Select Student</option>' +
//             students.map(student => 
//                 `<option value="${student.id}" 
//                     data-department="${student.department}"
//                     data-batch="${student.batch_year}"
//                     data-roll="${student.roll_number}">
//                     ${student.full_name} (${student.roll_number})
//                 </option>`
//             ).join('');
//     } catch (error) {
//         console.error('Error loading students:', error);
//         alert('Error loading student data');
//     }
// }

// async function populateDepartments() {
//     try {
//         const response = await fetch('http://localhost:5000/api/departments');
//         const departmentsData = await response.json();
        
//         const departmentFilter = document.getElementById('departmentFilter');
//         departmentFilter.innerHTML = '<option value="">Select Department</option>' +
//             departmentsData.map(dept => 
//                 `<option value="${dept}">${dept}</option>`
//             ).join('');
//     } catch (error) {
//         console.error('Error loading departments:', error);
//         alert('Error loading department data');
//     }
// }
// function renderPlacedStudentsTable(students) {
//     const tableBody = document.getElementById('placedStudentsBody');
//     tableBody.innerHTML = '';

//     students.forEach(student => {
//         const row = document.createElement('tr');
//         row.innerHTML = `
//             <td>${student.rollNo}</td>
//             <td>${student.name}</td>
//             <td>${student.department}</td>
//             <td>${student.batch}</td>
//             <td>${student.company}</td>
//             <td>${student.package}</td>
//             <td>${student.role || '-'}</td>
//             <td>${new Date(student.placementDate).toLocaleDateString()}</td>
//             <td>${student.status || 'Accepted'}</td>
//             <td>
//                 <button class="action-btn edit-btn" onclick="editStudent('${student.rollNo}')">Edit</button>
//                 <button class="action-btn delete-btn" onclick="deleteStudent('${student.rollNo}')">Delete</button>
//             </td>
//         `;
//         tableBody.appendChild(row);
//     });
// }

// function updateSummaryStats(students) {
//     const totalStudents = students.length;
//     const avgPackage = students.reduce((sum, student) => sum + student.package, 0) / totalStudents || 0;
//     const placementRate = (totalStudents / getTotalEligibleStudents()) * 100;

//     document.getElementById('totalStudentsCount').textContent = totalStudents;
//     document.getElementById('placementRate').textContent = `${placementRate.toFixed(1)}%`;
//     document.getElementById('avgPackageFiltered').textContent = `${avgPackage.toFixed(2)} LPA`;
// }

// function applyFilters() {
//     const batch = document.getElementById('batchFilter').value;
//     const department = document.getElementById('departmentFilter').value;
//     const company = document.getElementById('companyInput').value.trim().toLowerCase();
    
//     let filteredData = getAllPlacedStudents();
    
//     if (batch) {
//         filteredData = filteredData.filter(student => student.batch === batch);
//     }
//     if (department) {
//         filteredData = filteredData.filter(student => student.department === department);
//     }
//     if (company) {
//         filteredData = filteredData.filter(student => 
//             student.company.toLowerCase().includes(company)
//         );
//     }
    
//     renderPlacedStudentsTable(filteredData);
//     updateSummaryStats(filteredData);
// }

// function resetFilters() {
//     document.getElementById('batchFilter').value = '';
//     document.getElementById('departmentFilter').value = '';
//     document.getElementById('companyInput').value = '';
//     document.getElementById('searchInput').value = '';
    
//     loadPlacedStudentsData();
// }

// function handleSearch() {
//     const searchTerm = document.getElementById('searchInput').value.toLowerCase();
//     const allStudents = getAllPlacedStudents();
    
//     const filteredStudents = allStudents.filter(student => 
//         student.name.toLowerCase().includes(searchTerm) ||
//         student.rollNo.toLowerCase().includes(searchTerm)
//     );
    
//     renderPlacedStudentsTable(filteredStudents);
//     updateSummaryStats(filteredStudents);
// }

// // Utility function for debouncing search input
// function debounce(func, wait) {
//     let timeout;
//     return function executedFunction(...args) {
//         const later = () => {
//             clearTimeout(timeout);
//             func(...args);
//         };
//         clearTimeout(timeout);
//         timeout = setTimeout(later, wait);
//     };
// }

// async function populateStudentSelect() {
//     try {
//         // Replace with actual API call
//         const students = [
//             { id: "1", name: "John Doe", department: "Computer", batch: "2024" },
//             { id: "2", name: "Jane Smith", department: "IT", batch: "2024" }
//         ];
        
//         const studentSelect = document.getElementById('studentSelect');
//         studentSelect.innerHTML = '<option value="">Select Student</option>' +
//             students.map(student => 
//                 `<option value="${student.id}" 
//                     data-department="${student.department}"
//                     data-batch="${student.batch}">
//                     ${student.name}
//                 </option>`
//             ).join('');
//     } catch (error) {
//         console.error('Error loading students:', error);
//         alert('Error loading student data');
//     }
// }

// function updateStudentDetails() {
//     const studentSelect = document.getElementById('studentSelect');
//     const selectedOption = studentSelect.options[studentSelect.selectedIndex];
    
//     if (selectedOption.value) {
//         document.getElementById('studentDepartment').value = selectedOption.dataset.department;
//         document.getElementById('studentBatch').value = selectedOption.dataset.batch;
//     } else {
//         document.getElementById('studentDepartment').value = '';
//         document.getElementById('studentBatch').value = '';
//     }
// }

// async function savePlacementRecord() {
//     const formData = {
//         studentId: document.getElementById('studentSelect').value,
//         company: document.getElementById('companyInput').value.trim(),
//         package: document.getElementById('packageOffered').value,
//         role: document.getElementById('jobRole').value,
//         placementDate: document.getElementById('placementDate').value,
//         status: document.getElementById('offerStatus').value
//     };
    
//     try {
//         // Replace with actual API call
//         console.log('Saving placement record:', formData);
        
//         // Simulate successful save
//         alert('Placement record saved successfully');
//         document.getElementById('addPlacedStudentModal').style.display = "none";
//         document.getElementById('addPlacedStudentForm').reset();
        
//         // Refresh the table
//         await loadPlacedStudentsData();
//     } catch (error) {
//         console.error('Error saving placement record:', error);
//         alert('Error saving placement record');
//     }
// }

// function closeModal() {
//     document.getElementById('addPlacedStudentModal').style.display = "none";
// }

// // Placeholder functions for CRUD operations
// function editStudent(rollNo) {
//     console.log('Edit student:', rollNo);
//     // TODO: Implement edit functionality
//     alert('Edit functionality to be implemented');
// }

// function deleteStudent(rollNo) {
//     if (confirm('Are you sure you want to delete this record?')) {
//         console.log('Delete student:', rollNo);
//         // TODO: Implement delete functionality with actual API call
//         alert('Delete functionality to be implemented');
//     }
// }

// // Placeholder function for getting total eligible students
// function getTotalEligibleStudents() {
//     return 100; // Replace with actual implementation
// }

// // Placeholder function for getting all placed students
// function getAllPlacedStudents() {
//     // Replace with actual API call
//     return [
//         {
//             rollNo: "2024001",
//             name: "John Doe",
//             department: "Computer",
//             batch: "2024",
//             company: "Microsoft",
//             package: 15.5,
//             role: "Software Engineer",
//             placementDate: "2024-01-15",
//             status: "Accepted"
//         },
//         {
//             rollNo: "2024002",
//             name: "Jane Smith",
//             department: "IT",
//             batch: "2024",
//             company: "Google",
//             package: 18.0,
//             role: "Software Developer",
//             placementDate: "2024-01-20",
//             status: "Accepted"
//         }
//     ];
// }

// document.getElementById('studentSelect').addEventListener('change', updateStudentDetails);