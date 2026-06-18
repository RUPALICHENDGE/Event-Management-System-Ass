// import UserModel from "../../model/NewModel/userModel.js";
import { verifyJwt } from "../../utils/auth.js";
import AdminModel from "../adminUser/schema/admin-user.schema.js";

export const isAuth = async (req, res, next) => {
  try {
    if (!req?.context?.user) {
      return res.status(401).json({
        message: "Please log in",
        success: false,
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      message: error?.message || "Internal server error",
      success: false,
    });
  }
};

export const isAdmin = async (req, res, next) => {
  try {
    if (!req?.context?.user) {
      return res.status(401).json({
        message: "Please log in",
        success: false,
      });
    }

    const admin = await AdminModel.findById(req.context.user)
      .select("_id role cookie")
      .lean();

    if (!admin) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    const decodedToken = verifyJwt(admin.cookie);
    if (!decodedToken || decodedToken.uuid !== req.context.uuid) {
      return res.status(401).json({
        message: "Invalid or expired session",
        success: false,
      });
    }

    if (admin.role !== "admin") {
      return res.status(403).json({
        message: "Admin access required",
        success: false,
      });
    }

    req.context = {
      user: admin._id.toString(),
      role: admin.role,
      uuid: decodedToken.uuid,
    };
    next();
  } catch (error) {
    res.status(500).json({
      message: error?.message || "Internal server error",
      success: false,
    });
  }
};

export const setContext = async (req, res, next) => {
  try {
    let context = {
      user: undefined,
      role: undefined,
      uuid: undefined,
    };
    if (req?.cookies?.accessToken) {
      const user = verifyJwt(req.cookies.accessToken);
      if (user) {
        context.user = user.user;
        context.role = user.role;
        context.uuid = user.uuid;
      }
    }

    req.context = context;
    next();
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};
