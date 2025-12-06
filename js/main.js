// Data Definitions
const jaipurColleges = [
    "Jaganath University Jaipur",
    "Malaviya National Institute of Technology (MNIT) Jaipur",
    "Manipal University Jaipur",
    "Jaipur National University",
    "Amity University Jaipur",
    "JECRC University",
    "Swami Keshvanand Institute of Technology (SKIT)",
    "Poornima University",
    "Rajasthan Technical University (RTU)",
    "LNM Institute of Information Technology (LNMIIT)",
    "Apex University",
    "Mahatma Jyoti Rao Phoole University",
    "NIMS University",
    "Suresh Gyan Vihar University",
    "Vivekananda Global University",
    "Jayoti Vidyapeeth Women's University",
    "IIHMR University",
    "Bhartiya Skill Development University",
    "University of Technology",
    "Dr. K.N. Modi University"
];

const branches = [
    "B.Tech (CSE)",
    "B.Tech (IT)",
    "B.Tech (ECE)",
    "B.Tech (ME)",
    "B.Tech (CE)",
    "B.Tech (EE)",
    "Biotechnology",
    "BBA",
    "BCA",
    "MBA"
];

const departments = [
    "Engineering",
    "Management",
    "Applied Sciences",
    "Arts & Humanities",
    "Medical"
];

// Raw Data from User (Base List)
const baseStudentList = [
    ["0201250001", "Ram Kumar"], ["0201250002", "Dipika Sahu"], ["0201250003", "Priyanshi Solanki"], ["0201250004", "Ayush Tyagi"], ["0201250005", "Yashaswi Rajawat"],
    ["0201250006", "Abhishek Sharma"], ["0201250007", "Arnav"], ["0201250008", "Akshdeep Mittal"], ["0201250009", "Vikash Yadav"], ["0201250010", "Piyush"],
    ["0201250011", "Tanmay Parashar"], ["0201250012", "Nikhil Pandey"], ["0201250013", "Keshav Gupta"], ["0201250014", "Salim Khan"], ["0201250015", "Chanchal Verma"],
    ["0201250016", "Ravi Raj"], ["0201250017", "Kunal Sharma"], ["0201250018", "Brijmohan Yadav"], ["0201250019", "Nitesh Yadav"], ["0201250020", "Pankaj Kumar"],
    ["0201250021", "Priyanshu Kumar"], ["0201250022", "Tarun Rao"], ["0201250023", "bhoomika sharma"], ["0201250024", "Tanisha Chaukhani"], ["0201250025", "Tamanna Chaukhani"],
    ["0201250026", "Yeshika Sahu"], ["0201250027", "Palak Jain"], ["0201250028", "Aditya Rajpurohit"], ["0201250029", "Dharam Singh Bana"], ["0201250030", "Garvit Najwani"],
    ["0201250031", "Shubham Kumar Rajak"], ["0201250032", "Abhiram Kumar"], ["0201250033", "Vivek Kumar"], ["0201250034", "Durgesh Kumar"], ["0201250035", "Deepak Kumar"],
    ["0201250036", "Md Hanzalah"], ["0201250037", "Rishi Kumar"], ["0201250038", "Ganesh Kumar"], ["0201250039", "Deepak Kumar"], ["0201250040", "Nitesh Kumar"],
    ["0201250041", "Golu Kumar"], ["0201250042", "Kajal Kumari"], ["0201250043", "Yash Raj"], ["0201250044", "Rustam Kumar"], ["0201250045", "Shivshankar Kumar"],
    ["0201250046", "Shristi Kumari"], ["0201250047", "Shivam Kumar"], ["0201250048", "Sagar Kumar"], ["0201250049", "MD Qais Alam"], ["0201250050", "Kundan Kumar"],
    ["0201250051", "Subham Kumar Rai"], ["0201250052", "Raju Kumar"], ["0201250053", "Aadarshini Shrivastava"], ["0201250054", "Suman Kumar Paswan"], ["0201250055", "Himanshu kumar singh"],
    ["0201250056", "MD ARBAZ"], ["0201250057", "MD Azhar Alam"], ["0201250058", "Nitin patel"], ["0201250059", "Priyanshu Raj Chauhan"], ["0201250060", "krish kumar"],
    ["0201250061", "Pratham Prasoon"], ["0201250062", "Akash Kumar"], ["0201250063", "Ripu Kumar"], ["0201250064", "Md Saif Alam"], ["0201250065", "Anand Kumar"],
    ["0201250066", "Rishu Raj"], ["0201250068", "Shruti Kumari"], ["0201250069", "Harsh raj"], ["0201250070", "Khushboo Kumari"], ["0201250071", "Bipul Kumar"],
    ["0201250072", "Adarsh kumar"], ["0201250073", "Ravikant Kumar"], ["0201250074", "Ankita kumari"], ["0201250075", "Aniket Kumar Jha"], ["0205250001", "Yogesh Nath"],
    ["0207250002", "Aditya Aryan"], ["0207250003", "Om Ujala Kumar"], ["0207250004", "Aditya Kumar Yadav"], ["0207250005", "Masum Ali"], ["0207250006", "Tajir Mansuri"],
    ["0207250007", "MD Farhan"], ["0207250008", "Shashi Ranjan Kumar"], ["0207250009", "Niraj Kumar"], ["0207250010", "Rajan Kumar"], ["0207250011", "Aditya Kumar"],
    ["0207250012", "Sonu ansari"], ["0207250013", "Laxman Mahto"], ["0207250015", "Vishvash Kumar"], ["0207250016", "Arvind Kumar"], ["0207250017", "Abhiram Kumar"],
    ["0207250018", "Bikram Kumar"], ["0207250019", "Abhay Kumar Singh"], ["0207250020", "Md Asif Raza"], ["0209250001", "Anil Bairwa"], ["0209250002", "Ankit Kumar Yadav"],
    ["0209250003", "Ankit Kumar Sah"], ["0209250004", "Shivam Kumar"], ["0209250005", "Mohit Kumar"], ["0209250006", "Rakesh Kumar"], ["0209250007", "Nitish Kumar"],
    ["0209250008", "Rakesh Ranjan"], ["0209250009", "Raunak Kumar"], ["0211250001", "Mahendra Saini"], ["0211250003", "Shree Ram Kumar"], ["0211250004", "Mobassir Alam"],
    ["0211250005", "Dheeraj Kumar"], ["0211250006", "Aman Kumar"], ["0217250001", "Anil Ghasal"], ["0217250002", "Gaurav Kumar"]
];

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // No need to seed huge data to localStorage anymore. Using Virtual DB.
    setupDropdowns();
});

// Populate Dropdowns
function setupDropdowns() {
    const collegeSelects = document.querySelectorAll('#college');
    const branchSelect = document.getElementById('branch');
    const deptSelect = document.getElementById('department');

    if (collegeSelects.length > 0) {
        collegeSelects.forEach(select => {
            select.innerHTML = '<option value="">Select College</option>';
            jaipurColleges.forEach(college => {
                const option = document.createElement('option');
                option.value = college;
                option.textContent = college;
                select.appendChild(option);
            });
        });
    }

    if (branchSelect) {
        branchSelect.innerHTML = '<option value="">Select Branch</option>';
        branches.forEach(branch => {
            const option = document.createElement('option');
            option.value = branch;
            option.textContent = branch;
            branchSelect.appendChild(option);
        });
    }

    if (deptSelect) {
        deptSelect.innerHTML = '<option value="">Select Department</option>';
        departments.forEach(dept => {
            const option = document.createElement('option');
            option.value = dept;
            option.textContent = dept;
            deptSelect.appendChild(option);
        });
    }
}

// Helper to shuffle array (Fisher-Yates)
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// VIRTUAL DATABASE: Generate data on the fly
function getVirtualSeniors(college, branch) {
    if (!college) return [];

    let studentList = [...baseStudentList]; // Copy base list
    const isJaganathCSE = (college === "Jaganath University Jaipur" && branch === "B.Tech (CSE)");

    // If NOT Jaganath CSE, shuffle names for variety
    if (!isJaganathCSE) {
        studentList = shuffleArray(studentList);
    }

    // College Code generation
    const collegeCode = college.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 3);
    const branchCode = branch ? branch.replace(/[^A-Z]/g, '') : "GEN";

    return studentList.map((student, index) => {
        let enrollment, name;

        if (isJaganathCSE) {
            // ORIGINAL DATA for Jaganath CSE
            enrollment = student[0];
            name = student[1];
        } else {
            // RANDOMIZED DATA for others
            name = student[1]; // Name from shuffled list

            // Generate distinct NUMERIC enrollment pattern for others
            // Pattern: BatchYear(4) + CollegeIndex(2) + BranchIndex(2) + StudentIndex(3)
            // College Index: derived from jaipurColleges array index
            // Branch Index: derived from branches array index

            const collegeIdx = String(jaipurColleges.indexOf(college) + 10).slice(-2); // 10-99
            const branchIdx = String(branches.indexOf(branch) + 10).slice(-2); // 10-99
            const studentIdx = String(index + 1).padStart(3, '0');

            enrollment = `2021${collegeIdx}${branchIdx}${studentIdx}`;
        }

        return {
            name: name,
            enrollment: enrollment,
            college: college,
            branch: branch || "General",
            department: "Engineering",
            email: `${name.toLowerCase().replace(/\s+/g, '.')}@${collegeCode.toLowerCase()}.edu.in`,
            phone: "+91 98" + Math.floor(10000000 + Math.random() * 90000000),
            batch: isJaganathCSE ? "2025" : "2021-2025" // Jaganath 2025, others generalized
        };
    });
}

// Render Directory
window.renderDirectory = function (filters = {}, searchQuery = "") {
    const container = document.getElementById('directory-results');
    if (!container) return;

    container.innerHTML = '';

    const userCollege = localStorage.getItem('userCollege');
    const displayCollege = userCollege || filters.college;
    const displayBranch = filters.branch;

    // 1. Get Custom Added Seniors
    const customSeniors = JSON.parse(localStorage.getItem('seniorsData') || '[]');

    // 2. Get Virtual Seniors
    let virtualSeniors = [];
    if (displayCollege) {
        if (displayBranch) {
            virtualSeniors = getVirtualSeniors(displayCollege, displayBranch);
        } else {
            // Flatten all branches
            branches.forEach(b => {
                virtualSeniors = [...virtualSeniors, ...getVirtualSeniors(displayCollege, b)];
            });
        }
    }

    // 3. Combine Databases
    // Let's filter customSeniors to only include those NOT in the base list (e.g. manually added via Admin)
    const baseNames = new Set(baseStudentList.map(s => s[1]));
    const trulyCustomSeniors = customSeniors.filter(s => !baseNames.has(s.name));

    const allSeniors = [...trulyCustomSeniors, ...virtualSeniors];

    // 4. Filtering Logic matching View
    const filtered = allSeniors.filter(senior => {
        if (displayCollege && senior.college !== displayCollege) return false;
        if (displayBranch && senior.branch !== displayBranch) return false;

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            const hit = senior.name.toLowerCase().includes(q) || senior.enrollment.toLowerCase().includes(q);
            if (!hit) return false;
        }
        return true;
    });

    if (filtered.length === 0) {
        container.innerHTML = '<p class="text-center" style="grid-column: 1/-1; color: white; background: rgba(0,0,0,0.5); padding: 1rem; border-radius: 8px;">No seniors found. Try selecting a Branch.</p>';
        return;
    }

    // Optimization: Render only first 100
    const toRender = filtered.slice(0, 100);

    toRender.forEach(senior => {
        const card = document.createElement('div');
        card.className = 'student-card';
        card.innerHTML = `
            <h3>${senior.name}</h3>
            <p><span class="label">Enrollment:</span> ${senior.enrollment}</p>
            <p><span class="label">Branch:</span> ${senior.branch}</p>
            <p><span class="label">Email:</span> <a href="mailto:${senior.email}">${senior.email}</a></p>
            <p><span class="label">Phone:</span> ${senior.phone}</p>
            <p><span class="label">Batch:</span> ${senior.batch}</p>
        `;
        container.appendChild(card);
    });
};

// Handle Selection Form Submit
const selectionForm = document.getElementById('selection-form');
if (selectionForm) {
    const collegeDisplay = document.getElementById('user-college-display');
    if (collegeDisplay) {
        collegeDisplay.textContent = localStorage.getItem('userCollege') || 'Not Selected';
    }

    selectionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const branch = document.getElementById('branch').value;
        const department = "";

        const filters = {
            college: localStorage.getItem('userCollege'),
            branch,
            department
        };
        localStorage.setItem('currentFilters', JSON.stringify(filters));
        window.location.href = 'directory.html';
    });
}

// Directory Page Load
if (window.location.pathname.includes('directory.html')) {
    const savedFilters = JSON.parse(localStorage.getItem('currentFilters') || '{}');
    window.renderDirectory(savedFilters);

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            window.renderDirectory(savedFilters, e.target.value);
        });
    }
}

// Auth Mock
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const enrollment = document.getElementById('enrollment').value;
        const college = document.getElementById('college').value;

        if (enrollment && college) {
            localStorage.setItem('user', enrollment);
            localStorage.setItem('userCollege', college);
            window.location.href = 'selection.html';
        } else {
            alert("Please select a college and enter enrollment number.");
        }
    });
}

// Add Senior (Admin)
const adminForm = document.getElementById('admin-form');
if (adminForm) {
    adminForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newSenior = {
            name: document.getElementById('name').value,
            enrollment: document.getElementById('enrollment').value,
            college: document.getElementById('college').value,
            branch: document.getElementById('branch').value,
            department: document.getElementById('department').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            batch: document.getElementById('batch').value
        };

        const seniors = JSON.parse(localStorage.getItem('seniorsData') || '[]');
        seniors.push(newSenior);
        localStorage.setItem('seniorsData', JSON.stringify(seniors));

        alert('Senior added successfully!');
        adminForm.reset();
    });
}
