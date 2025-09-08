// Desktop-First Dashboard JavaScript with jQuery
// This script provides interactive functionality for the desktop dashboard

$(document).ready(function() {
    
    // Initialize tooltips and popovers
    $('[data-bs-toggle="tooltip"]').tooltip();
    $('[data-bs-toggle="popover"]').popover();
    
    // Table row selection functionality
    $('#employeeTable tbody tr').click(function() {
        $(this).toggleClass('table-active');
    });
    
    // Search functionality for the table
    function filterTable() {
        var searchTerm = $('#searchInput').val().toLowerCase();
        $('#employeeTable tbody tr').each(function() {
            var text = $(this).text().toLowerCase();
            if (text.indexOf(searchTerm) > -1) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    }
    
    // Add search input to the table header
    if ($('#employeeTable').length) {
        var searchHtml = `
            <div class="input-group mb-3">
                <input type="text" class="form-control" id="searchInput" placeholder="Search employees...">
                <button class="btn btn-outline-secondary" type="button" id="clearSearch">Clear</button>
            </div>
        `;
        $('#employeeTable').before(searchHtml);
        
        // Bind search events
        $('#searchInput').on('keyup', filterTable);
        $('#clearSearch').click(function() {
            $('#searchInput').val('');
            filterTable();
        });
    }
    
    // Sort table functionality
    $('#employeeTable th').click(function() {
        var table = $(this).parents('table').eq(0);
        var rows = table.find('tr:gt(0)').toArray().sort(comparer($(this).index()));
        this.asc = !this.asc;
        if (!this.asc) {
            rows = rows.reverse();
        }
        for (var i = 0; i < rows.length; i++) {
            table.append(rows[i]);
        }
        
        // Update sort indicators
        table.find('th').removeClass('sort-asc sort-desc');
        $(this).addClass(this.asc ? 'sort-asc' : 'sort-desc');
    });
    
    function comparer(index) {
        return function(a, b) {
            var valA = getCellValue(a, index);
            var valB = getCellValue(b, index);
            return $.isNumeric(valA) && $.isNumeric(valB) ? valA - valB : valA.toString().localeCompare(valB);
        };
    }
    
    function getCellValue(row, index) {
        return $(row).children('td').eq(index).text();
    }
    
    // Add sort indicators to table headers
    $('#employeeTable th').each(function() {
        $(this).append(' <i class="bi bi-arrow-down-up text-muted"></i>');
        $(this).css('cursor', 'pointer');
    });
    
    // Dashboard card animations
    $('.card').hover(
        function() {
            $(this).find('.card-body').animate({
                paddingTop: '2.5rem',
                paddingBottom: '2.5rem'
            }, 200);
        },
        function() {
            $(this).find('.card-body').animate({
                paddingTop: '2rem',
                paddingBottom: '2rem'
            }, 200);
        }
    );
    
    // Sidebar navigation highlighting
    $('.sidebar .nav-link').click(function(e) {
        e.preventDefault();
        $('.sidebar .nav-link').removeClass('active');
        $(this).addClass('active');
        
        // Simulate page navigation
        var section = $(this).attr('href').substring(1);
        showSection(section);
    });
    
    function showSection(section) {
        // Hide all content sections
        $('main > div').hide();
        
        // Show selected section (in a real app, this would load different content)
        switch(section) {
            case 'dashboard':
                $('main > div').show();
                break;
            case 'users':
                $('#employeeTable').closest('.card').show();
                $('main > div').not($('#employeeTable').closest('.card')).hide();
                break;
            case 'reports':
                // Show reports section (placeholder)
                $('main').append('<div class="alert alert-info">Reports section - Coming soon!</div>');
                break;
            case 'settings':
                // Show settings section (placeholder)
                $('main').append('<div class="alert alert-info">Settings section - Coming soon!</div>');
                break;
        }
    }
    
    // Quick action buttons functionality
    $('.btn').click(function() {
        var buttonText = $(this).text();
        
        switch(buttonText) {
            case 'Add New Employee':
                showAddEmployeeModal();
                break;
            case 'Generate Report':
                generateReport();
                break;
            case 'Send Newsletter':
                sendNewsletter();
                break;
            case 'Backup Data':
                backupData();
                break;
        }
    });
    
    function showAddEmployeeModal() {
        var modalHtml = `
            <div class="modal fade" id="addEmployeeModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Add New Employee</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="addEmployeeForm">
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">First Name</label>
                                            <input type="text" class="form-control" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Last Name</label>
                                            <input type="text" class="form-control" required>
                                        </div>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Position</label>
                                            <input type="text" class="form-control" required>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="mb-3">
                                            <label class="form-label">Department</label>
                                            <select class="form-select" required>
                                                <option value="">Select Department</option>
                                                <option value="Engineering">Engineering</option>
                                                <option value="Marketing">Marketing</option>
                                                <option value="Sales">Sales</option>
                                                <option value="HR">Human Resources</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Email</label>
                                    <input type="email" class="form-control" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Phone</label>
                                    <input type="tel" class="form-control" required>
                                </div>
                            </form>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" form="addEmployeeForm" class="btn btn-primary">Add Employee</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        $('body').append(modalHtml);
        var modal = new bootstrap.Modal(document.getElementById('addEmployeeModal'));
        modal.show();
        
        // Clean up modal after it's hidden
        $('#addEmployeeModal').on('hidden.bs.modal', function() {
            $(this).remove();
        });
    }
    
    function generateReport() {
        // Simulate report generation
        var loadingHtml = '<div class="alert alert-info">Generating report... Please wait.</div>';
        $('main').prepend(loadingHtml);
        
        setTimeout(function() {
            $('.alert').remove();
            $('main').prepend('<div class="alert alert-success">Report generated successfully! <a href="#" class="alert-link">Download PDF</a></div>');
        }, 2000);
    }
    
    function sendNewsletter() {
        // Simulate newsletter sending
        $('main').prepend('<div class="alert alert-warning">Newsletter sent to 2,847 subscribers!</div>');
    }
    
    function backupData() {
        // Simulate data backup
        $('main').prepend('<div class="alert alert-info">Data backup initiated. Estimated completion: 5 minutes.</div>');
    }
    
    // Table row actions
    $(document).on('click', '.btn-edit', function() {
        var row = $(this).closest('tr');
        var name = row.find('td:eq(1)').text();
        alert('Edit employee: ' + name);
    });
    
    $(document).on('click', '.btn-delete', function() {
        var row = $(this).closest('tr');
        var name = row.find('td:eq(1)').text();
        
        if (confirm('Are you sure you want to delete ' + name + '?')) {
            row.fadeOut(400, function() {
                $(this).remove();
            });
        }
    });
    
    // Auto-refresh dashboard data (simulated)
    setInterval(function() {
        // Update random metrics
        var randomUsers = Math.floor(Math.random() * 100) + 2800;
        var randomRevenue = Math.floor(Math.random() * 5000) + 45000;
        
        $('.card:contains("Total Users") .h5').text(randomUsers.toLocaleString());
        $('.card:contains("Revenue") .h5').text('$' + randomRevenue.toLocaleString());
    }, 30000); // Update every 30 seconds
    
    // Initialize dashboard
    console.log('Desktop Dashboard initialized successfully!');
    
    // Add some visual feedback for interactions
    $('body').on('click', function() {
        // Add subtle ripple effect
        var ripple = $('<div class="ripple"></div>');
        $('body').append(ripple);
        
        setTimeout(function() {
            ripple.remove();
        }, 600);
    });
    
    // Keyboard shortcuts for power users
    $(document).keydown(function(e) {
        if (e.ctrlKey || e.metaKey) {
            switch(e.key) {
                case 'f':
                    e.preventDefault();
                    $('#searchInput').focus();
                    break;
                case 'n':
                    e.preventDefault();
                    showAddEmployeeModal();
                    break;
                case 'r':
                    e.preventDefault();
                    generateReport();
                    break;
            }
        }
    });
    
    // Show keyboard shortcuts help
    $('body').append(`
        <div class="position-fixed bottom-0 end-0 p-3" style="z-index: 11">
            <div class="toast" role="alert" id="shortcutsToast">
                <div class="toast-header">
                    <strong class="me-auto">Keyboard Shortcuts</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
                </div>
                <div class="toast-body">
                    <kbd>Ctrl+F</kbd> - Search<br>
                    <kbd>Ctrl+N</kbd> - New Employee<br>
                    <kbd>Ctrl+R</kbd> - Generate Report
                </div>
            </div>
        </div>
    `);
    
    // Show shortcuts on first visit
    if (!localStorage.getItem('shortcutsShown')) {
        setTimeout(function() {
            var toast = new bootstrap.Toast(document.getElementById('shortcutsToast'));
            toast.show();
            localStorage.setItem('shortcutsShown', 'true');
        }, 3000);
    }

    //test hamburger
   document.querySelectorAll('.sidebar .nav-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault(); // elak default lompat kasar
            
            // target section ikut href
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);

            if (target) {
            // kalau guna custom sidebar -> hide balik
            document.querySelector('.sidebar').classList.remove('show');

            // scroll smooth
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            }
        });
    });

});
