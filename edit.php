<?php
include('db.php');
$id = $_GET['id'];

// Fetch the current record
$data = mysqli_query($conn, "SELECT * FROM student WHERE id=$id");
$row = mysqli_fetch_assoc($data);

if(isset($_POST['update'])){
    $name = $_POST['name'];
    $email = $_POST['email'];
    $mobile = $_POST['mobile'];
    $department = $_POST['department']; // Using the full name here

    // Update query with the correct column name: 'department'
    $sql = "UPDATE student SET 
            name='$name', 
            email='$email', 
            mobile='$mobile', 
            department='$department' 
            WHERE id=$id";

    if(mysqli_query($conn, $sql)){
        header('location: index.php');
    } else {
        echo "Error updating record: " . mysqli_error($conn);
    }
}
?>

<form method="POST">
    <p>Name: <input type="text" name="name" value="<?php echo $row['name']; ?>"></p>
    <p>Email: <input type="email" name="email" value="<?php echo $row['email']; ?>"></p>
    <p>Mobile: <input type="text" name="mobile" value="<?php echo $row['mobile']; ?>"></p>
    
    <p>Department: <input type="text" name="department" value="<?php echo $row['department']; ?>"></p>
    
    <button type="submit" name="update">Update Record</button>
</form>