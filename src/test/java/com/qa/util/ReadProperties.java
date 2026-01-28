package com.qa.util;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.util.Properties;

/** alt shift+j to add comment
 * ctr shift+o to add imports
 * @author pravi
 *This class has methods to read the properties from config.properties file
 *
 */


public class ReadProperties {
	
	/**
	 * @return this method will load the properties and return the object of properties class
	 *
	 */
	public static Properties loadProperties() {

		// Open the File
		File objfile = new File("AppConfig/config.properties");
		
		// Read the File
		FileInputStream objfis = null;
		try {
			objfis = new FileInputStream(objfile);
		} catch (FileNotFoundException e1) {

			e1.printStackTrace();
		}

		Properties objprop = new Properties();
		try {
			objprop.load(objfis);
		} catch (IOException e) {

			e.printStackTrace();
		}
		return objprop;

	}
	
	
	/**
	 * @return this method will read app url from config file and return app url
	 *
	 */	
	public static String getappURL() {

		return loadProperties().getProperty("appURL");

	}
	

	
	/**
	 * @return this method will read implicit wait from config file and return implicit wait
	 *
	 */
		public static long implicitWaitTime() {

			return Long.parseLong(loadProperties().getProperty("implicitWaitTime"));

		}
		
		/**
		 * @return this method will read AppUserName from config file and return AppUserName
		 *
		 */	
		public static String getAppUserName() {
			return loadProperties().getProperty("userName");
		}
		
		
		/**
		 * @return this method will read AppPassword from config file and return AppPassword
		 *
		 */	
		public static String getAppPassword() {
			return loadProperties().getProperty("password");
		}
		
		/**
		 * @return this method will read Fluent Wait from config file and return Fluent Wait
		 *
		 */	

		public static long getFluentWaitTime() {

			return Long.parseLong(loadProperties().getProperty("fluentWaitTime"));
		}
}