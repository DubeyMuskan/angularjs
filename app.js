var app = angular.module("employeeApp", []);

app.controller("employeeCtrl", function($scope, $http) {
  $http.get("data.json").then(function(response) {
    $scope.employees = response.data;
    $scope.displayedEmployees = angular.copy($scope.employees);
    $scope.newEmp = {};
    $scope.isEditing = false;


    $scope.companies = [...new Set($scope.employees.map(e => e.companyName))].map(c => ({
      name: c,
      selected: false,
      tempSelected: false
    }));

    $scope.designations = [...new Set($scope.employees.map(e => e.designation))].map(d => ({
      name: d,
      selected: false,
      tempSelected: false
    }));

   
    $scope.applyCompanyFilter = function() {
      $scope.companies.forEach(c => c.selected = c.tempSelected);
      $scope.updateDisplayedList();
    };

    $scope.applyDesignationFilter = function() {
      $scope.designations.forEach(d => d.selected = d.tempSelected);
      $scope.updateDisplayedList();
    };

    $scope.updateDisplayedList = function() {
      const selectedCompanies = $scope.companies.filter(c => c.selected).map(c => c.name);
      const selectedDesignations = $scope.designations.filter(d => d.selected).map(d => d.name);

      $scope.displayedEmployees = $scope.employees.filter(emp => {
        const companyMatch = selectedCompanies.length === 0 || selectedCompanies.includes(emp.companyName);
        const designationMatch = selectedDesignations.length === 0 || selectedDesignations.includes(emp.designation);
        return companyMatch && designationMatch;
      });
    };

    $scope.applyHike = function() {
      $scope.employees.forEach(emp => {
        if (emp.companyName === "DataWave Analytics") {
          emp.salary = Math.round(emp.salary * 1.1);
        }
      });
      $scope.updateDisplayedList();
    };
    $scope.saveEmployee = function() {
      if ($scope.isEditing) {
        const index = $scope.employees.findIndex(e => e.employeeId === $scope.newEmp.employeeId);
        $scope.employees[index] = angular.copy($scope.newEmp);
        $scope.isEditing = false;
      } else {
        $scope.newEmp.employeeId = "EMP" + String($scope.employees.length + 1).padStart(3, "0");
        $scope.employees.push(angular.copy($scope.newEmp));
      }
      $scope.newEmp = {};
      $scope.updateDisplayedList();
    };

    $scope.editEmployee = function(emp) {
      $scope.isEditing = true;
      $scope.newEmp = angular.copy(emp);
    };

    $scope.deleteEmployee = function(emp) {
      const index = $scope.employees.indexOf(emp);
      if (index !== -1) $scope.employees.splice(index, 1);
      $scope.updateDisplayedList();
    };
  });
});