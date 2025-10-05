const CategoryTab = () => {

    return (
        <div className="bg-[#F8F9FD] flex justify-between py-3 mx-10 rounded-lg mb-5">
            <div className="flex space-x-10">
                <p>Price</p>
                <p>Size</p>
                <p>Sale</p>
                <p>Product Type</p>
            </div>
            <div className="flex space-x-10">
                <p>More Filter</p>
                <p>Recommended</p>
            </div>
        </div>
    )
}

export default CategoryTab