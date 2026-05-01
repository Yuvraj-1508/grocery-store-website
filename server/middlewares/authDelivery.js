import jwt from "jsonwebtoken";

const authDelivery = async (req, res, next) => {
  const { deliveryBoyToken } = req.cookies;

  if (!deliveryBoyToken) {
    return res.json({
      success: false,
      message: "Not Authorized",
    });
  }

  try {
    const tokenDecode = jwt.verify(deliveryBoyToken, process.env.JWT_SECRET);

    req.deliveryBoyId = tokenDecode.id;
    req.body.deliveryBoyId = tokenDecode.id;
    next();
  } catch (error) {
    return res.json({
      success: false,
      message: "Invalid Token",
    });
  }
};

export default authDelivery;
