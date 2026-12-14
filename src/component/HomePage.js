import React from "react";
import { useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { BoxProviderContext } from "../context/ContextProvider";
import { Row, Form, Table, Col, Button } from "react-bootstrap";
import instance from "../utils/Index";
function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const selectedDepartments = searchParams.getAll("department");
  const { listEmp, setListEmp, listDep, listPro, listWork } =
    useContext(BoxProviderContext);

  const deleteEmployee = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    try {
      await instance.delete(`/employees/${id}`);
      setListEmp(listEmp.filter((employee) => employee.id !== id));
    } catch {
      window.alert("Could not delete employee. Please try again.");
    }
  };

  const updateSearchParams = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const toggleDepartment = (departmentId) => {
    const params = new URLSearchParams(searchParams);
    const departments = selectedDepartments.includes(departmentId)
      ? selectedDepartments.filter((id) => id !== departmentId)
      : [...selectedDepartments, departmentId];
    params.delete("department");
    departments.forEach((id) => params.append("department", id));
    setSearchParams(params);
  };

  const listEmploy = listEmp.map((c) => ({
    ...c,
    dep: listDep.find((d) => String(d.id) === String(c.depId)),
    work: listWork
      .filter((w) => String(w.empId) === String(c.id))
      .map((w) => ({
        ...w,
        pro: listPro.find((p) => String(p.id) === String(w.proId)),
      })),
  }));

  const result = listEmploy.filter((m) => {
    const matchSearch = m.empName?.lastName
      .toLowerCase()
      .startsWith(search.toLowerCase());
    const matchDepartment =
      selectedDepartments.length === 0 ||
      selectedDepartments.includes(String(m.dep?.id));
    return matchSearch && matchDepartment;
  });

  return (
    <div>
      <Row>
        <Col md={2}>
          <h2 style={{ fontSize: "20px" }}>Departments Filter</h2>
          {listDep.map((department) => (
            <Form.Check
              key={department.id}
              type="checkbox"
              label={department.depName}
              checked={selectedDepartments.includes(String(department.id))}
              onChange={() => toggleDepartment(String(department.id))}
            />
          ))}
        </Col>
        <Col md={10}>
          <h2>Employee Directory</h2>
          <Form style={{ marginLeft: "30px" }}>
            <Row style={{ maxWidth: "1000px" }}>
              <Form.Control
                placeholder="Search by Employee Name (e.g `An`, `Tran`)"
                value={search}
                onChange={(e) => updateSearchParams("search", e.target.value)}
              />
            </Row>
            <br />
            <Row>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Salary</th>
                    <th>Department</th>
                    <th>Dependents</th>
                    <th>Participating Projects (Total Hours)</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {result.map((e) => {
                    return (
                      <tr key={e.id}>
                        <td>{e.id}</td>
                        <td>
                          {e.empName?.lastName} {e.empName?.firstName}
                        </td>
                        <td>{e.empSalary}</td>
                        <td>{e.dep?.depName || "N/A"}</td>
                        <td>{e.dependents?.length || 0}</td>
                        <td>
                          {e.work
                            .map(
                              (w) =>
                                `${w.pro?.proName || ""} (${w.workHours} hours)`,
                            )
                            .join(", ") || "Has not participated"}
                        </td>
                        <td>
                          <Button>Detail</Button> <Button>Edit</Button>{" "}
                          <Button onClick={() => deleteEmployee(e.id)}>
                            Delete
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </Row>
          </Form>
        </Col>
      </Row>
    </div>
  );
}

export default HomePage;
