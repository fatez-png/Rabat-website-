import React, { useState, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Tooltip,
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  useDisclosure,
} from "@nextui-org/react";
import { FaEdit, FaTrashAlt, FaPlus } from "react-icons/fa";
import "../styling/admin.css";

// Table configurations for each section
const tableConfigs: Record<string, Array<{ name: string; uid: string }>> = {
  tourism: [
    { name: "ID", uid: "id" },
    { name: "Name", uid: "name" },
    { name: "Description", uid: "description" },
    { name: "Address", uid: "address" },
    { name: "Type", uid: "type" },
    { name: "Image URL", uid: "imageUrl" },
    { name: "Latitude", uid: "latitude" },
    { name: "Longitude", uid: "longitude" },
    { name: "Actions", uid: "actions" }, // Add Actions column
  ],
  students: [
    { name: "ID", uid: "id" },
    { name: "Name", uid: "name" },
    { name: "Description", uid: "description" },
    { name: "Address", uid: "address" },
    { name: "Type", uid: "type" },
    { name: "Image URL", uid: "imageUrl" },
    { name: "Details", uid: "details" },
    { name: "Latitude", uid: "latitude" },
    { name: "Longitude", uid: "longitude" },
    { name: "Actions", uid: "actions" }, // Add Actions column
  ],
  businesses: [
    { name: "ID", uid: "id" },
    { name: "Name", uid: "name" },
    { name: "Description", uid: "description" },
    { name: "Image URL", uid: "imageUrl" },
    { name: "Type", uid: "type" },
    { name: "Actions", uid: "actions" }, // Add Actions column
  ],
  jobs: [
    { name: "ID", uid: "id" },
    { name: "Title", uid: "title" },
    { name: "Description", uid: "description" },
    { name: "Address", uid: "address" },
    { name: "Work Type", uid: "workType" },
    { name: "Industry", uid: "industry" },
    { name: "Salary", uid: "salary" },
    { name: "Company", uid: "company" },
    { name: "Actions", uid: "actions" }, // Add Actions column
  ],
  users: [
    { name: "ID", uid: "id" },
    { name: "Email", uid: "email" },
    { name: "Full Name", uid: "fullname" },
    { name: "Role", uid: "role" },
    { name: "Password", uid: "password" },
    { name: "Actions", uid: "actions" }, // Add Actions column
  ],
};

const AdminPage: React.FC = () => {
  const [activeModule, setActiveModule] = useState("tourism");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedRow, setSelectedRow] = useState<Record<string, any> | null>(null);
  const [isCreateMode, setIsCreateMode] = useState(false);
  const [data, setData] = useState<Array<Record<string, any>>>([]);

  useEffect(() => {
    fetchData();
  }, [activeModule]);

  const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:8081/api/${activeModule}/all`);
      const result = await response.json();
      console.log("Fetched data:", result); // Log the response to see what is being returned
      if (Array.isArray(result)) {
        setData(result);
      } else {
        setData([]);
        console.error("Unexpected response format:", result);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setData([]);
    }
  };

  const handleEditClick = (row: Record<string, any>) => {
    setSelectedRow(row);
    setIsCreateMode(false);
    onOpen();
  };

  const handleCreateClick = () => {
    const newRow = tableConfigs[activeModule].reduce((acc, col) => {
      if (col.uid !== "actions") {
        acc[col.uid] = "";
      }
      return acc;
    }, {} as Record<string, any>);
    setSelectedRow(newRow);
    setIsCreateMode(true);
    onOpen();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement> | { target: { value: string } }, key: string) => {
    if (selectedRow) {
      setSelectedRow({ ...selectedRow, [key]: e.target.value });
    }
  };

  const handleSelectChange = (value: string, key: string) => {
    if (selectedRow) {
      setSelectedRow({ ...selectedRow, [key]: value });
    }
  };

  const handleSaveClick = async () => {
    console.log("handleSaveClick started");
    try {
      const url = `http://localhost:8081/api/${activeModule}/${isCreateMode ? 'create' : `update/${selectedRow?.id}`}`;
      const method = isCreateMode ? 'POST' : 'PUT';
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(selectedRow),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      fetchData();
      onClose();
    } catch (error) {
      console.error("Error saving data:", error);
    }
    console.log("handleSaveClick ended");
  };

  const handleDeleteClick = async (id: number) => {
    console.log("handleDeleteClick started");
    try {
      const url = `http://localhost:8081/api/${activeModule}/delete/${id}`;
      const response = await fetch(url, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      fetchData();
    } catch (error) {
      console.error("Error deleting data:", error);
    }
    console.log("handleDeleteClick ended");
  };

  const renderTable = () => {
    const columns = tableConfigs[activeModule];

    return (
      <>
        <Button
          className="create-button"
          style={{
            width: "100%",
            backgroundColor: "#28a745",
            color: "#fff",
            fontSize: "20px",
            fontWeight: "bold",
            marginBottom: "20px",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#218838")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#28a745")}
          onClick={handleCreateClick}
        >
          <FaPlus style={{ marginRight: "10px" }} /> Create
        </Button>
        <Table aria-label={`${activeModule} table`}>
          <TableHeader columns={columns}>
            {(column) => (
              <TableColumn key={column.uid} align="start">
                {column.name}
              </TableColumn>
            )}
          </TableHeader>
          <TableBody items={data}>
            {data.map((item) => (
              <TableRow key={item.id}>
                {columns.map((col) => (
                  <TableCell key={col.uid} style={col.uid === "imageUrl" ? { maxWidth: "150px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } : {}}>
                    {col.uid === "actions" ? (
                      <div className="relative flex items-center gap-2">
                        <Tooltip content="Edit">
                          <span className="text-lg text-default-400 cursor-pointer" onClick={() => handleEditClick(item)}>
                            <FaEdit />
                          </span>
                        </Tooltip>
                        <Tooltip color="danger" content="Delete">
                          <span className="text-lg text-danger cursor-pointer" onClick={() => handleDeleteClick(item.id)}>
                            <FaTrashAlt />
                          </span>
                        </Tooltip>
                      </div>
                    ) : (
                      item[col.uid]
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </>
    );
  };

  return (
    <div className="admin-page" style={{ marginTop: "70px" }}>
      <div className="side-menu">
        <Button
          className={`menu-item ${activeModule === "tourism" ? "active" : ""}`}
          onClick={() => setActiveModule("tourism")}
        >
          Tourism
        </Button>
        <Button
          className={`menu-item ${activeModule === "students" ? "active" : ""}`}
          onClick={() => setActiveModule("students")}
        >
          Students
        </Button>
        <Button
          className={`menu-item ${activeModule === "businesses" ? "active" : ""}`}
          onClick={() => setActiveModule("businesses")}
        >
          Businesses
        </Button>
        <Button
          className={`menu-item ${activeModule === "jobs" ? "active" : ""}`}
          onClick={() => setActiveModule("jobs")}
        >
          Jobs
        </Button>
        <Button
          className={`menu-item ${activeModule === "users" ? "active" : ""}`}
          onClick={() => setActiveModule("users")}
        >
          Users
        </Button>
      </div>
      <div className="content">{renderTable()}</div>

      <Modal backdrop="blur" isOpen={isOpen} onClose={onClose}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">{isCreateMode ? `Create ${activeModule.slice(0, -1)}` : `Edit ${activeModule.slice(0, -1)}`}</ModalHeader>
              <ModalBody>
                {selectedRow &&
                  Object.keys(selectedRow).map((key) => (
                    key !== "id" && key !== "actions" && (
                      <Input
                        key={key}
                        label={key.charAt(0).toUpperCase() + key.slice(1)}
                        value={selectedRow[key]}
                        onChange={(e) => handleInputChange(e, key)}
                        fullWidth
                        isClearable
                      />
                    )
                  ))}
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={handleSaveClick}>
                  Save
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
};

export default AdminPage;
