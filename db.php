<?php
// Added :3307 to localhost because of your port change
$conn = mysqli_connect("localhost:3307", "root", "", "studentdb");

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>