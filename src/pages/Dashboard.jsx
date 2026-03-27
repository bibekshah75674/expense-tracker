  import React, { useState } from "react";
  import Navbar from "../components/Navbar";
  import { useDisclosure } from "@mantine/hooks";
  import { Modal, Button, Table } from "@mantine/core";
  import { useForm } from "@mantine/form";
  import { NumberInput, TextInput, Select } from "@mantine/core";
  import { DateInput } from "@mantine/dates";
  import { useEffect } from "react";
  import { SimpleGrid } from "@mantine/core";

  import axios from "axios";

  const Dashboard = () => {
    const [opened, { open, close }] = useDisclosure(false);
    const [updateOpened, setUpdateOpened] = useState(false);
    const [currentExpense, setCurrentExpense] = useState(null);

    const [expenses, setExpenses] = useState([]);

    const [totalExpenses, setTotalExpenses] = useState(0);
    const [thisMonthExpenses, setThisMonthExpenses] = useState(0);
    const [totalTransactions, setTotalTransactions] = useState(0);
    const [ categoriesCount, setCategoriesCount ] = useState(0);

    // add expense ko form
    const form = useForm({
      initialValues: {
        amount: 0,
        description: "",
        category: "",
        date: null,
      },

      validate: {
        amount: (value) => (value <= 0 ? "Enter valid amount" : null),
        description: (value) =>
          value.length < 3 ? "Description too short" : null,
        category: (value) => (!value ? "Select category" : null),
        date: (value) => (!value ? "Select date" : null),
      },
    });

    //add expense
    const addExpense = async (values) => {
      try {
        const formattedValues = {
          ...values,
          date: values.date
            ? new Date(values.date).toISOString().split("T")[0]
            : null,
        };
        const res = await axios.post(
          "http://localhost:8000/expense-tracker/create-expense",
          formattedValues,
        );
        console.log(res.data);
        alert("Expense added successfully");
        fetchExpenses();
        form.reset();
        close();
      } catch (error) {
        console.log(error);
      }
    };

    // const fetch all expenses
    const fetchExpenses = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8000/expense-tracker/expenses",
        );
        setExpenses(res.data);
        
      } catch (error) {
        console.log(error);
      }
    };

    // delete expense
    const deleteExpense = async (id) => {
      try {
        await axios.delete(
          `http://localhost:8000/expense-tracker/delete-expense/${id}`,
        );
        fetchExpenses();
      } catch (error) {
        console.log(error);
      }
    };

    // update form
    const updateForm = useForm({
      initialValues: {
        amount: 0,
        description: "",
        category: "",
        date: null,
      },

      validate: {
        amount: (value) => (value <= 0 ? "Enter valid amount" : null),
        description: (value) =>
          value.length < 3 ? "Description too short" : null,
        category: (value) => (!value ? "Select category" : null),
        date: (value) => (!value ? "Select date" : null),
      },
    });

    // updateExpense
    const updateExpense = async (values) => {
    try {
      const formattedValues = {
        ...values,
        date: values.date
          ? new Date(values.date).toISOString().split("T")[0]
          : null,
      };
      await axios.put(
        `http://localhost:8000/expense-tracker/update-expense/${currentExpense._id}`,
        formattedValues
      );
      alert("Expense updated successfully");
      setUpdateOpened(false);
      fetchExpenses(); // refresh table
    } catch (error) {
      console.log(error);
    }
  };


    const rows = expenses.map((exp) => (
      <Table.Tr key={exp._id} >
        <Table.Td>{new Date(exp.date).toLocaleDateString()}</Table.Td>
        <Table.Td>{exp.description}</Table.Td>
        <Table.Td>{exp.category}</Table.Td>
        <Table.Td>{exp.amount}</Table.Td>
        <Table.Td className="flex flex-row gap-2 ">
          <Button variant="filled" color="teal" size="xs" radius="md"
          onClick={()=>{
            setCurrentExpense(exp);
            updateForm.setValues({
              amount:exp.amount,
              description:exp.description,
              category:exp.category,
              date: new Date(exp.date)
            });
            setUpdateOpened(true);
          }}
          >
            Update
          </Button>
          <Button
            variant="filled"
            color="red"
            size="xs"
            radius="md"
            onClick={() => {
              if (
                window.confirm("Are you sure you want to delete this expense?")
              ) {
                deleteExpense(exp._id);
              }
            }}
          >
            Delete
          </Button>
        </Table.Td>
      </Table.Tr>
    ));


    useEffect(() => {
  fetchExpenses();
}, []); 

    useEffect(() => {
      const total = expenses.reduce((acc, expense) => acc + Number(expense.amount), 0);
    setTotalExpenses(total);

    const thisMonthTotal = expenses
      .filter(exp => new Date(exp.date).getMonth() === new Date().getMonth())
      .reduce((acc, exp) => acc + Number(exp.amount), 0);
    setThisMonthExpenses(thisMonthTotal);

    setTotalTransactions(expenses.length);

    const categories = new Set(expenses.map(exp => exp.category));
    setCategoriesCount(categories.size);
    }, [expenses]);

    const storedUser = localStorage.getItem("user");

    return (
      <>
      <div className="maincontainer">
        <Navbar />

        <div className="p-4 text-xl font-medium">
  {storedUser ? `Welcome, ${storedUser}!` : "Welcome!"}
</div>

        <h1 className="text-4xl font-bold p-4">Expense summary</h1>
        <SimpleGrid cols={4} className="p-4">
          <div className="border-2 rounded-2xl flex flex-col gap-4 p-4 ">
            <div className="text-2xl font-medium">Total Expenses</div>
            <div>{totalExpenses}</div>
          </div>
          <div className="text-2xl border-2 rounded-2xl flex flex-col gap-4 p-4 ">
            <div className="font-medium">This Month</div>
            <div>{thisMonthExpenses}</div>
          </div>
          <div className="text-2xl border-2 rounded-2xl flex flex-col gap-4 p-4 ">
            <div className="font-medium">Total Transactions</div>
            <div>{totalTransactions}</div>
          </div>
          <div className="text-2xl border-2 rounded-2xl flex flex-col gap-4 p-4 ">
            <div className="font-medium">Categories</div>
            <div>{categoriesCount}</div>
          </div>
        </SimpleGrid>

        <Modal
          opened={opened}
          onClose={close}
          title="Add New Expense"
          centered
          overlayProps={{
            backgroundOpacity: 0.55,
            blur: 3,
          }}
        >
          {/* Modal content */}
          <form onSubmit={form.onSubmit(addExpense)}>
            {/* Amount */}
            <NumberInput
              label="Amount"
              placeholder="Enter amount"
              {...form.getInputProps("amount")}
            />

            {/* Description */}
            <TextInput
              label="Description"
              placeholder="Enter description"
              mt="md"
              {...form.getInputProps("description")}
            />

            {/* Category Dropdown */}
            <Select
              label="Category"
              placeholder="Select category"
              mt="md"
              data={[
                "Food",
                "Transport",
                "Shopping",
                "Bills",
                "Entertainment",
                "Other",
              ]}
              {...form.getInputProps("category")}
            />

            <DateInput
              label="Date"
              placeholder="Pick date"
              mt="md"
              {...form.getInputProps("date")}
            />
            <div className="flex flex-row justify-around">
              <Button type="submit" mt="sm" color="black">
                Add expense
              </Button>

              <Button
                type="button"
                mt="sm"
                color="black"
                onClick={() => {
                  form.reset();
                }}
              >
                cancel
              </Button>
            </div>
          </form>
        </Modal>

        <div className="flex flex-row justify-between p-4">
          <h2 className="text-3xl">History</h2>
          <Button variant="filled" color="black" onClick={open}>
            Add Expense
          </Button>
        </div>

        <div className="p-4">
        <Table className="table-fixed">
          <Table.Thead>
            <Table.Tr>
              <Table.Th className="w-1/5">Date</Table.Th>
              <Table.Th className="w-1/5">Description</Table.Th>
              <Table.Th className="w-1/5">Category</Table.Th>
              <Table.Th className="w-1/5">Amount</Table.Th>
              <Table.Th className="w-1/5">Action</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
        </div>

        {/* expense modal */}
        <Modal
          opened={updateOpened}
          onClose={()=>setUpdateOpened(false)}
          title="Update Expense"
          centered
          overlayProps={{
            backgroundOpacity: 0.55,
            blur: 3,
          }}
        >
          {/* Modal content */}
          <form onSubmit={updateForm.onSubmit(updateExpense)}>
            {/* Amount */}
            <NumberInput
              label="Amount"
              placeholder="Enter amount"
              {...updateForm.getInputProps("amount")}
            />

            {/* Description */}
            <TextInput
              label="Description"
              placeholder="Enter description"
              mt="md"
              {...updateForm.getInputProps("description")}
            />

            {/* Category Dropdown */}
            <Select
              label="Category"
              placeholder="Select category"
              mt="md"
              data={[
                "Food",
                "Transport",
                "Shopping",
                "Bills",
                "Entertainment",
                "Other",
              ]}
              {...updateForm.getInputProps("category")}
            />

            <DateInput
              label="Date"
              placeholder="Pick date"
              mt="md"
              {...updateForm.getInputProps("date")}
            />
            <div className="flex flex-row justify-around">
              <Button type="submit" mt="sm" color="black">
                Update 
              </Button>

              <Button
                type="button"
                mt="sm"
                color="black"
                onClick={() => {
                  updateForm.reset()
                }}
              >
                clear
              </Button>
            </div>
          </form>
        </Modal>
        </div>
      </>
    );
  };

  export default Dashboard;
